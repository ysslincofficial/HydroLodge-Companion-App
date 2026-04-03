import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function Article() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Article</Text>
            <Button title='Back' onPress={router.back}/>
        </View>
    ) 
}