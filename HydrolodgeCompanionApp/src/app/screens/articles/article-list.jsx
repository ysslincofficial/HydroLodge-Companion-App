import { useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, SafeAreaContext } from 'react-native'
import ArticlePreviewCard from '@/src/components/article-preview-card'
import styles from '../../../style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams } from 'expo-router'

export default function ArticleList() {
    const router = useRouter()
    const { categoryName, categoryID } = useLocalSearchParams()
    const bodyText = `Body text of the article goes here. This will be a preview paragraph of the article contents.Body text of the article goes here. This will be a preview paragraph of the article contents.`
    return (
        <SafeAreaView>
            <NavBar/>
               <Text style={[styles.headerDefault,{marginTop: 100}]}>List of Articles For</Text>
               <Text style={[styles.subtitle]}>{categoryName}</Text>
            <ScrollView>
            <View style={{paddingTop: 20, paddingBottom: 150, flex: 1, justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                <ArticlePreviewCard title="Setting Up Your Hydrolodge" bodyText={bodyText} onPress={()=>router.navigate('/screens/articles/article')}/>
                <ArticlePreviewCard title="Easy Work Day Plant-Based Recipes" bodyText={bodyText}/>
                 <ArticlePreviewCard title="Growing Tips for Hydroponics" bodyText={bodyText}/>
                  <ArticlePreviewCard title="The History of Hydroponics" bodyText={bodyText}/>
                  <Text style={{fontStyle: 'italic'}}>End of search results</Text>
             </View>     
             </ScrollView>      
        </SafeAreaView>
    ) 
}