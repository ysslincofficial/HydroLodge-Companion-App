import { useRouter } from 'expo-router'
import { View, Text, Button, StyleSheet, FlatList, TextInput } from 'react-native'
import styles from '../../../style'
import SearchBarTextInput from '@/src/components/input-fields/search-bar-text-input'
import NavBar from '@/src/components/nav-bar/nav-bar'
import ButtonFull from '@/src/components/buttons/button-full-width'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useState } from 'react'
import SearchButton from '@/src/components/buttons/search-button'
import { useWindowDimensions } from 'react-native'
// import React, { useState } from 'react';
// import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';

export default function ArticlesHome() {
    const router = useRouter()
    const insets = useSafeAreaInsets()
    
    const categories = [
        {
            categoryID: 1,
            categoryName: "Plant Care & Growing Basics"
        },
        {
            categoryID: 2,
            categoryName: "Cultural Food Days"
        },
         {
            categoryID: 3,
            categoryName: "Dietitian Support"
        },
         {
            categoryID: 4,
            categoryName: "Meal Planning Sessions"
        },
         {
            categoryID: 5,
            categoryName: "Cooking Classes"
        }
    ]

        /**
     * Callback for navigation to avoid rendering bug
     * @param {*} id 
     */
    const navigateToArticlePreview = (id,categoryName) => {
        router.navigate({
            pathname: '/screens/articles/article-list',
            params: {
                categoryID: id,
                categoryName: categoryName,
                // plantName: currentList[id - 1].PlantName
            }
        }) // pass id for use in effect
    }
      const [search, setSearch] = useState('');
        const [filteredData, setFilteredData] = useState('');

    const handleSearch = (text) => {
        setSearch(text);
        const filtered = text.toLowerCase();
        setFilteredData(filtered);
  };

    const height = useWindowDimensions().height;
    const width = useWindowDimensions().width;
    const localStyles = StyleSheet.create({
    categoryStyle: {
      flex: 1,
      marginBottom: 20,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 10,
    },
    input: {
      width: width*.7,
      height: 50,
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
  });
  
    return (
        <SafeAreaProvider>
           
            {/* Search bar is not currently active */}
        <SafeAreaView style={{paddingTop: insets.top}}>
            <Text style={[styles.headerDefault,{marginTop: 50}]}>Education Articles</Text>
            <View style={localStyles.container}>
              <TextInput
                style={[localStyles.input]}
                inputMode='text'
                placeholder="Search for Article Here"
                value={search}
                onChangeText={handleSearch}
            /><SearchButton onPress={()=>{navigateToArticlePreview(0,filteredData)}}/></View>
           
            </SafeAreaView>
        
        {/* Categories FlatList  */}
        <View style={localStyles.categoryStyle}>
            <FlatList 
                data={categories}
                renderItem={({item}) => <ButtonFull text={item.categoryName}  onPress={() => {navigateToArticlePreview(item.categoryID,item.categoryName)}}/>}
                keyExtractor={item => item.categoryID} //what to put here
                scrollEnabled={false}
            />
            </View>
         <NavBar/> 
        </SafeAreaProvider>      
    ) 
}

