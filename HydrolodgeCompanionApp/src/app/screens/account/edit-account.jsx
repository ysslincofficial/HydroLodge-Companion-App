import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function EditAccount() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Edit Account</Text>
            <Button title='Edit Password' onPress={() => router.navigate('/screens/account/edit-password')}/>
            <Button title='Back' onPress={() => {router.back()}}/>
        </View>
    )
}