import { useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, SafeAreaContext } from 'react-native'
import ArticleFullCard from '@/src/components/article-full-card'
import styles from '../../../style'
import NavBar from '@/src/components/nav-bar/nav-bar'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Article() {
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
                   <ScrollView style={{marginTop: 30}}>
                    <View style={{paddingBottom: 50, flex: 1, justifyContent: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 10}}>
                    <ArticleFullCard title="Article title goes here" subtitle={"category goes here"} bodyText={bodyText}/>
                    </View>     
                    </ScrollView>      
               </SafeAreaView>
    ) 
}