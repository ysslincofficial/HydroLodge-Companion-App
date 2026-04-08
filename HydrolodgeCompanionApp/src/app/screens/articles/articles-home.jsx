import { useRouter } from 'expo-router'
import { View, Text, Button, StyleSheet, FlatList, StatusBar } from 'react-native'
import styles from '../../../style'
import SearchBarTextInput from '@/src/components/input-fields/search-bar-text-input'
import NavBar from '@/src/components/nav-bar/nav-bar'
import ButtonFull from '@/src/components/buttons/button-full-width'
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function ArticlesHome() {
    const router = useRouter()
    const insets = useSafeAreaInsets()

    const categories = [
        {
            categoryID: 1,
            name: "Plant Care & Growing Basics"
        },
        {
            categoryID: 2,
            name: "Cultural Food Days"
        },
         {
            categoryID: 3,
            name: "Dietitian Support"
        },
         {
            categoryID: 4,
            name: "Meal Planning Sessions"
        },
         {
            categoryID: 5,
            name: "Cooking Classes"
        }
    ]

        /**
     * Callback for navigation to avoid rendering bug
     * @param {*} id 
     */
    const navigateToArticlePreview = (id) => {
        router.navigate({
            pathname: '/screens/articles/article-list',
            params: {
                // lodgeName: lodgeName,
                categoryID: id,
                // plantName: currentList[id - 1].PlantName
            }
        }) // pass id for use in effect
    }

    return (
        <SafeAreaProvider>
           
            {/* Search bar is not currently active */}
        <SafeAreaView style={{paddingTop: insets.top}}>
            <Text style={[styles.headerDefault,{marginTop: 50}]}>Education Articles</Text>
            <SearchBarTextInput searchItem="Articles"/>
            </SafeAreaView>
        {/* Categories FlatList  */}
        <View style={localStyles.categoryStyle}>
            <FlatList 
                data={categories}
                renderItem={({item}) => <ButtonFull text={item.name}  onPress={() => {navigateToArticlePreview(item.categoryID)}}/>}
                keyExtractor={item => item.categoryID} //what to put here
                scrollEnabled={false}
            />
            </View>
         <NavBar/> 
        </SafeAreaProvider>      
    ) 
}

const localStyles = StyleSheet.create({
    categoryStyle:{
        flex: 1,
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    }
   
})