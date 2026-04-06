import { useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, SafeAreaContext } from 'react-native'
import ArticleFullCard from '@/src/components/article-full-card'
import styles from '../../../style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import { SafeAreaView } from 'react-native-safe-area-context'

// TODO: have the article title and content match the preview card 
    // via passing info or calling API
export default function Article() {
    const router = useRouter()
        const bodyText = `Body-ody-ody-ody-ody-ody-ody-ody Ody-ody-ody-ody-ody-ody-ody Body-ody-ody-ody-ody-ody-ody-ody
                        Ody-ody-ody-ody-ody-ody-ody Body-ody-ody-ody-ody-ody-ody-ody Ody-ody-ody-ody-ody-ody-ody`
    return (
          <SafeAreaView>
                   <NavBar/>
                   <ScrollView style={{marginTop: 30}}>
                    <View style={{paddingBottom: 50, flex: 1, justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                    <ArticleFullCard title="Setting Up Your Hydrolodge" subtitle={"Plant Care & Growing Basics"} bodyText={bodyText}/>
                    </View>     
                    </ScrollView>      
               </SafeAreaView>
    ) 
}