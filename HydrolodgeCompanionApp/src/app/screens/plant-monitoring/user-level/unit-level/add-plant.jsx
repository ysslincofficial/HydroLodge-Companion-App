import { useRouter } from 'expo-router'
import { View, Text, Button, StyleSheet, FlatList, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import style from '@/src/style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import SearchBarTextInput from '@/src/components/input-fields/search-bar-text-input'
import ButtonQuarterWidth from '@/src/components/buttons/button-quarter-width'
import { useState } from 'react'
import ButtonFull from '@/src/components/buttons/button-full-width'
import SearchButton from '@/src/components/buttons/search-button'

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

          const [search, setSearch] = useState('');
        const [filteredData, setFilteredData] = useState('');

    const handleSearch = (text) => {
        setSearch(text);
        const filtered = text.toLowerCase();
        setFilteredData(filtered);
  };
    //TODO: need to fix this so that the list will filter (through DB call?)
    function filterAddPlantOptions(){
        console.log("add plant search term is: ", filteredData )
    }
    return (
        <SafeAreaView style={{flex: 1, alignItems: 'center' }}>
            <NavBar />
            <View style={{marginTop: 100}}>
                <Text style={style.headerDefault}>Add a Plant</Text>
                    <View style={localStyles.container}>
                              <TextInput
                                style={[localStyles.input]}
                                inputMode='text'
                                placeholder="Search for Article Here"
                                value={search}
                                onChangeText={handleSearch}
                            /><SearchButton onPress={filterAddPlantOptions}/></View>
                <FlatList 
                    data={plantList}
                    renderItem={({item}) => <ButtonFull text={item.name} onPress={router.back} />}
                    contentContainerStyle={{gap: 10, backgroundColor: '#dadada', padding: 10, borderRadius: 10}}
                    //TODO: need padding but its shifting the buttons to the right
                />
            </View>
        </SafeAreaView>
    )
}

const localStyles = StyleSheet.create({
    input: {
        width: 300,
        height: 50,
        borderWidth: 1, 
        padding: 12, 
        fontSize: 16, 
        borderRadius: 8,
        borderColor: '#ddd', 
        backgroundColor: '#fff'
    },
    container:{
        padding: 5,
        gap: 5,
        justifyContent: 'space-around',
        flexDirection: 'row',
        alignContent: 'center'
    }
})