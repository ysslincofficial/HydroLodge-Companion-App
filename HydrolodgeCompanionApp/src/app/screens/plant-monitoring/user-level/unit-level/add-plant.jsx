import { useRouter } from 'expo-router'
import { View, Text, Button, StyleSheet, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import style from '@/src/style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import SearchBarTextInput from '@/src/components/input-fields/search-bar-text-input'
import ButtonQuarterWidth from '@/src/components/buttons/button-quarter-width'
import { useState } from 'react'
import ButtonFull from '@/src/components/buttons/button-full-width'

export default function AddPlant() {
    const plantSeedData = [
        {
            id: 1,
            name: "Onion",
        },
        {
            id: 2,
            name: "Radish",
        },
        {
            id: 3,
            name: "Garlic",
        },
        {
            id: 4,
            name: "Ginger",
        },
        {
            id: 5,
            name: "Potato"
        }
    ]
    
    const router = useRouter()
    const [plantList, setPlantList] = useState(plantSeedData)

    return (
        <SafeAreaView style={{flex: 1, alignItems: 'center' }}>
            <NavBar />
            <View style={{marginTop: 100}}>
                <Text style={style.headerDefault}>Add a Plant</Text>
                <SearchBarTextInput searchItem={"for a Plant"} />
                <FlatList 
                    data={plantList}
                    renderItem={({item}) => <ButtonFull text={item.name} onPress={router.back} />}
                    contentContainerStyle={{gap: 10}}
                />
            </View>
            {/* Decided the add/cancel buttons should be excluded simply due to having to implement "checkbox" like buttons */}
            {/* <View style={{flex:1, width: '100%'}}> 
                <View style={{flex:1, flexDirection: 'row', alignContent: 'space-between'}}>
                    <View style={{flex:1}}>
                        <View style={{alignSelf: 'center'}}>
                            <ButtonQuarterWidth text="Cancel"/>
                        </View>
                    </View>
                    <View style={{flex:1}}>
                        <View style={{alignSelf: 'center'}}>
                            <ButtonQuarterWidth text="Add"/>
                        </View>
                    </View>
                </View>
            </View> */}
        </SafeAreaView>
    )
}