import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function ArticleList() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Article List</Text>
            <Button title='Article' onPress={() => router.navigate('/screens/articles/article')}/>
            <Button title='Back' onPress={router.back}/>
        </View>
    ) 
}