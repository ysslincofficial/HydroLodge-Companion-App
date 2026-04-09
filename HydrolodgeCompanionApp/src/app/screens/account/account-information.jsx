import { View, Text, Button } from 'react-native'
import { useRouter } from 'expo-router'
import { SafeAreaView, useSafeAreaInsets,SafeAreaProvider } from 'react-native-safe-area-context';
import { useWindowDimensions } from 'react-native';


export default function AccountInformation() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Account Information</Text>
            <Button title='Edit Account' onPress={() => router.navigate('/screens/account/edit-account')}/>
            <Button title='Delete Account' onPress={() => router.navigate('/screens/account/delete-account')}/>
            <Button title='Back' onPress={() => router.back()}/>
        </View>
    )
}