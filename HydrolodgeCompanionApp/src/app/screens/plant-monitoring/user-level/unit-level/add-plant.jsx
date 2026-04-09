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
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useWindowDimensions } from 'react-native'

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
    const insets = useSafeAreaInsets();
    const height = useWindowDimensions().height;
    const width = useWindowDimensions().width;
    const localStyles = StyleSheet.create({
      input: {
        width: width*.7,
        height: insets.top,
        borderWidth: 1,
        padding: 12,
        fontSize: 16,
        borderRadius: 8,
        borderColor: "#ddd",
        backgroundColor: "#fff",
      },
      container: {
        padding: 5,
        gap: 5,
        justifyContent: "space-around",
        flexDirection: "row",
        alignContent: "center",
      },
      flatList:{
        gap: height*0.01, 
        backgroundColor: '#dadada', 
        padding: 10, 
        borderRadius: 10,
        alignSelf: 'center'
      }
    });
    return (
        <SafeAreaView style={{flex: 1, alignItems: 'center' }}>
            <NavBar />
            <View style={{marginTop: insets.top}}>
                <Text style={[style.headerDefault,{marginTop: insets.top}]}>Add a Plant</Text>
                    <View style={localStyles.container}>
                              <TextInput
                                style={[localStyles.input]}
                                inputMode='text'
                                placeholder="Search for Plant Here"
                                value={search}
                                onChangeText={handleSearch}
                            /><SearchButton onPress={filterAddPlantOptions}/></View>
                <FlatList 
                    data={plantList}
                    renderItem={({item}) => <ButtonFull text={item.name} onPress={router.back} />}
                    contentContainerStyle={localStyles.flatList}
                />
            </View>
        </SafeAreaView>
    )
}

