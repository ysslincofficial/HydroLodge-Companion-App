import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'
import LandingPageTile from '@/src/components/buttons/landing-page-tile'
import NavBar from '@/src/components/nav-bar/nav-bar'
import style from '../../style.js'
export default function Landing() {
    const router = useRouter()
    return (
        <View style={{marginTop: 50}}>
           <NavBar/>
            <Text style={[style.headerDefault]}>Landing</Text>
            <View style={{paddingTop: 175, flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20}}>
            <LandingPageTile text='Articles' onPress={() => router.navigate('/screens/articles/articles-home')}/>
            <LandingPageTile text='Plant Monitoring' onPress={() => router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
            <LandingPageTile text='Kids Corner' onPress={() => router.navigate('/screens/kids-corner')}/>
            <LandingPageTile text='Events' onPress={() => router.navigate('/screens/events')}/>
                
        </View>
        </View>
        
    ) 
}