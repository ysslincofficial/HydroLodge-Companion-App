import { useRouter } from 'expo-router'
import { View, Text, Button,Image } from 'react-native'
import NavBar from '@/src/components/nav-bar/nav-bar'
import styles from '../../style'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function Events() {
    const router = useRouter()
    return (
        <SafeAreaView style={{flex: 1}}>
             <NavBar/>
            <View style={{marginTop: 100}}>
            <Text style={styles.headerDefault}>Events</Text>
            <Text style={{textAlign:'center'}}>Here's a preview of the events page</Text>
            <Image style={{marginLeft: 5,borderWidth: 2, borderColor: 'black', padding: 20, width: 400, height: 600, resizeMode: 'center',marginBottom: 20}}source={require('../../../assets/images/events_overview.png')}/>
            <Button title='Back' onPress={router.back}/>
               
        </View>
        
       
        </SafeAreaView>
    ) 
}