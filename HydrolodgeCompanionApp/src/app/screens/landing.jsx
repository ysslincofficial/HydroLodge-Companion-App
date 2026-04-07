import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'
import LandingPageTile from '@/src/components/buttons/landing-page-tile'
import NavBar from '@/src/components/nav-bar/nav-bar'
import style from '../../style.js'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Landing() {
    const router = useRouter()
    return (
        <SafeAreaView>
           <NavBar backBool="True"/>
            <Text style={[style.headerDefault,{marginTop: 100}]}>Your Sweet Spot Life: {"\n"}Hydrolodge App</Text>
            <View style={{paddingTop: 130, flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20}}>
                <LandingPageTile text='Articles' iconName={"book-open"} onPress={() => router.navigate('/screens/articles/articles-home')}/>
                <LandingPageTile text='Plant Monitoring' iconName={"leaf"} onPress={() => router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
                <LandingPageTile text='Kids Corner' iconName={"child-reaching"}onPress={() => router.navigate('/screens/kids-corner')}/>
                <LandingPageTile text='Events' iconName={"calendar-days"}onPress={() => router.navigate('/screens/events')}/>
            </View>
        </SafeAreaView>
        
    ) 
}