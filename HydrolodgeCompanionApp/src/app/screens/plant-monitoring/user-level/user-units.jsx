import NavBar from '@/src/components/nav-bar/nav-bar'
import { useRouter } from 'expo-router'
import { View, Text, Button, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import style from '@/src/style'
import ButtonFull from '@/src/components/buttons/button-full-width'
import AddButton from '@/src/components/buttons/add-button'

export default function UserUnits() {
    const router = useRouter()
    return (
        <SafeAreaView>
            <NavBar/>
            <Text style={[style.headerDefault,{textAlign: "center", marginTop: 100}]}>User Lodges</Text>
            <View style={localStyles.lodgeList}>
                <ButtonFull text="Lodge 1" onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
                <ButtonFull text="Lodge 2" onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
                <ButtonFull text="Lodge 3" onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
                <ButtonFull text="Kitchen Lodge" onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
                <ButtonFull text="Lodge 4" onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data')}/>
                <AddButton  onPress={() => router.navigate('/screens/plant-monitoring/user-level/add-unit')}/>
            </View>
        </SafeAreaView>
    )
}

const localStyles = StyleSheet.create({
        lodgeList: {
        minHeight: 370,
        backgroundColor: '#dadada',
        marginBottom: 10,
        padding: 10,
        borderRadius: 10,
        marginTop: 50, 
        flexDirection: 'column',
        justifyContent: 'flex-start', 
        gap: 10, 
        alignItems:'center'}
    })