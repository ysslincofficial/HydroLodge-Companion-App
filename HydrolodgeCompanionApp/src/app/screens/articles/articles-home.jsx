import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'
import styles from '../../../style'
import SearchBarTextInput from '@/src/components/input-fields/search-bar-text-input'
import NavBar from '@/src/components/nav-bar/nav-bar'
import ButtonFull from '@/src/components/buttons/button-full-width'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ArticlesHome() {
    const router = useRouter()
    return (
        <SafeAreaView>
           
            {/* Search bar is not currently active */}
        <View style={{marginTop: 100}}>
            <Text style={styles.headerDefault}>Education Articles</Text>
            <SearchBarTextInput searchItem="Articles"/>
            </View>
        <View style={{marginTop: 80, height: '50%', justifyContent: 'space-between', alignItems: 'center'}}>
            <ButtonFull text={"Plant Care & Growing Basics" }onPress={() => router.navigate('/screens/articles/article-list')}/>
            <ButtonFull text={"Cultural Food Days"}onPress={() => router.navigate('/screens/articles/article-list')}/>
            <ButtonFull text={"Dietitian Support"}onPress={() => router.navigate('/screens/articles/article-list')}/>
            <ButtonFull text={"Meal Planning Sessions"}onPress={() => router.navigate('/screens/articles/article-list')}/>
            <ButtonFull text={"Cooking Classes"}onPress={() => router.navigate('/screens/articles/article-list')}/>
        </View>
         <NavBar/> 
        </SafeAreaView>      
    ) 
}