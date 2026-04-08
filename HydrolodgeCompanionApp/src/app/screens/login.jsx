import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function Login() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Login</Text>
            <Button title='Registration' onPress={() => router.navigate('/screens/account/registration-page')}/>
            <Button title='Landing' onPress={() => router.navigate('/screens/landing')}/>
        </View>
    )
}