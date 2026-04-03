import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function UserUnits() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>User Units</Text>
            <Button title='Add Unit' onPress={() => router.navigate('/screens/plant-monitoring/user-level/add-unit')}/>
            <Button title='Unit Plants & Sensor Data' onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
            <Button title='Back' onPress={router.back}/>
        </View>
    )
}