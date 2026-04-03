import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function UnitPlantsSensorData() {
    const router = useRouter()
    return (
        <View style={{marginTop: 100}}>
            <Text style={{textAlign: "center"}}>Unit Plants Sensor Data</Text>
            <Button title='Add Plant' onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/add-plant')}/>
            <Button title='View Plant' onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/plant-level/unit-plant')}/>
            <Button title='Back' onPress={router.back}/>
        </View>
    )
}