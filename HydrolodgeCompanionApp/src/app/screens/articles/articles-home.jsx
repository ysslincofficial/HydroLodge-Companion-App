import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function ArticlesHome() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Articles Home</Text>
            <Button title='Articles List' onPress={() => router.navigate('/screens/articles/article-list')}/>
            <Button title='Back' onPress={router.back}/>
        </View>
    ) 
}