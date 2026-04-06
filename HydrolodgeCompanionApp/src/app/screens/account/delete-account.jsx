import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function DeleteAccount() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Delete Account</Text>
            <Button title='Back' onPress={() => router.back()}/>
        </View>
    )
}