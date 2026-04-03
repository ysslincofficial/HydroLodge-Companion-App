import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function Landing() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Landing</Text>
            <Button title='Articles' onPress={() => router.navigate('/screens/articles/articles-home')}/>
            <Button title='Plant Monitoring' onPress={() => router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
            <Button title='Kids Corner' onPress={() => router.navigate('/screens/kids-corner')}/>
            <Button title='Events' onPress={() => router.navigate('/screens/events')}/>
        </View>
    ) 
}