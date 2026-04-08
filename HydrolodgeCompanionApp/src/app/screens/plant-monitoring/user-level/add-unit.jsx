import { useRouter } from 'expo-router'
import { View, Text, Button } from 'react-native'
import style from '@/src/style'
import GenericTextInput from '@/src/components/input-fields/generic-text-input'
import { SafeAreaView } from 'react-native-safe-area-context'
import NavBar from '@/src/components/nav-bar/nav-bar'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6'
import CancelButton from '@/src/components/buttons/cancel-button'
import ButtonDefault from '@/src/components/buttons/button-default'

export default function AddUnit() {
    const router = useRouter()
    return (
        <SafeAreaView>
            <NavBar/>
        <View style={{marginTop: 100}}>
            <Text style={style.headerDefault}>Add A Lodge</Text>
            <View style={{marginTop: 50, flexDirection: 'row', justifyContent: 'center', textAlign: 'center'}}>
            <GenericTextInput placeholder="Name your new Lodge" style={{textAlign:'center'}}/>
        </View>
        <View style={{marginTop: 150, flexDirection: 'row',justifyContent:'center'}}>
            <FontAwesome6 name="leaf" size={200} color="grey"/>
        </View>
        <View style={{marginTop: 100, flexDirection: 'row', justifyContent:'space-around'}}>
            <CancelButton onPress={() => router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
            <ButtonDefault text="ADD" onPress={() => router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
        </View>

        </View>
        </SafeAreaView>
    )
}