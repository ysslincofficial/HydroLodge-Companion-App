import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function Registration() {
    const router = useRouter()
        return (
            <View style={{marginTop: 100}}>
                <Text style={{textAlign: "center"}}>Registration</Text>
                <Button title='Back' onPress={router.back}/>
                <Button title='Registration' onPress={() => router.navigate('/screens/registration')}/>
            </View>
        ) 
}