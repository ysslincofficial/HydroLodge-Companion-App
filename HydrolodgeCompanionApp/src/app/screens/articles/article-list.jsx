import { useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, SafeAreaContext } from 'react-native'
import ArticlePreviewCard from '@/src/components/article-preview-card'
import styles from '../../../style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ArticleList() {
    const router = useRouter()
    const bodyText = `Body-ody-ody-ody-ody-ody-ody-ody
Ody-ody-ody-ody-ody-ody-ody (Mwah)
Body-ody-ody-ody-ody-ody-ody-ody
Ody-ody-ody-ody-ody-ody-ody
Body crazy, curvy, wavy, big titties, lil' waist (Yeah, yeah, yeah)
Body crazy, curvy, wavy, big titties, lil' waist (Mwah)
Body-ody-ody-ody-ody-ody-ody-ody
Ody-ody-ody-ody-ody-ody-ody`
    return (
        <SafeAreaView>
            <NavBar/>
               <Text style={[styles.headerDefault,{marginTop: 40}]}>List of Articles For</Text>
               <Text style={[styles.subtitle]}>'Search term goes here'</Text>
            <ScrollView>
            <View style={{paddingTop: 20, paddingBottom: 150, flex: 1, justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                <ArticlePreviewCard title="click this article!" bodyText={bodyText} onPress={()=>router.navigate('/screens/articles/article')}/>
                <ArticlePreviewCard title="example article2" bodyText={bodyText}/>
                 <ArticlePreviewCard title="example article3" bodyText={bodyText}/>
                  <ArticlePreviewCard title="example article4" bodyText={bodyText}/>
                  <Text style={{fontStyle: 'italic'}}>End of search results</Text>
             </View>     
             </ScrollView>      
        </SafeAreaView>
    ) 
}