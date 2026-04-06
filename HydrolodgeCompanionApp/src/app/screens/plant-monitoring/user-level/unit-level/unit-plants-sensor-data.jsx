import NavBar from '@/src/components/nav-bar/nav-bar'
import { useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, FlatList, StyleSheet } from 'react-native'
import style from '@/src/style'
import LayerSelectionBar from '@/src/components/layer-selection-bar'
import { SafeAreaView } from 'react-native-safe-area-context'
import ButtonFullWithIcon from '@/src/components/buttons/button-full-width-with-icon'
import StopLightBox from '@/src/components/stop-light-box'
import { Background } from '@react-navigation/elements'

export default function UnitPlantsSensorData() {
    const router = useRouter()
    
    const plants = [
        {
            PlantID: 1,
            PlantName: "Onion",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 2,
            PlantName: "Radish",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 3,
            PlantName: "Garlic",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 4,
            PlantName: "Ginger",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 5,
            PlantName: "Onion",
            CreationDate: "2025-04-05"
        }
    ]

    function SensorDataItem({text, sensorData, sensorReading, ranking}) {
        return (
            <View style={localStyles.sensorDataItem}>
                <Text>{text}</Text>
                <StopLightBox text={sensorData} ranking={ranking}/>
                <Text>{sensorReading}</Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={{flex:1}}>
            <NavBar />
            <ScrollView contentContainerStyle={{flex:1, alignItems:'center'}}>
                <Text style ={[style.headerDefault]}>Lodge 1</Text>
                <LayerSelectionBar />
                {/* the flatlist will likely have scrolling disabled, see https://www.w3tutorials.net/blog/error-virtualizedlists-should-never-be-nested-inside-plain-scrollviews-with-the-same-orientation/*/}
                <FlatList 
                    data={plants}
                    renderItem={({item}) => <ButtonFullWithIcon text={item.PlantName} />}
                    keyExtractor={item => item.PlantID}
                    scrollEnabled={false}
                />
                <View style={localStyles.sensorDataArea}>
                    <SensorDataItem text="Water Level" sensorData="50%" sensorReading="Moderate" ranking={2} />
                    <SensorDataItem text="pH Level" sensorData="6" sensorReading="Good" ranking={1} />
                    <SensorDataItem text="Saturation" sensorData="30" sensorReading="Very Dry" ranking={3} />
                    <SensorDataItem text="Air Temp" sensorData="21°C" sensorReading="Good" ranking={1} />
                    <SensorDataItem text="Humidity" sensorData="50%" sensorReading="Moderate" ranking={2} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
    
    // return (
    //     <View style={{marginTop: 100}}>
    //         <Text style={{textAlign: "center"}}>Unit Plants Sensor Data</Text>
    //         <Button title='Add Plant' onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/add-plant')}/>
    //         <Button title='View Plant' onPress={() => router.navigate('/screens/plant-monitoring/user-level/unit-level/plant-level/unit-plant')}/>
    //         <Button title='Back' onPress={router.back}/>
    //     </View>
    // )
}

const localStyles = StyleSheet.create({
    plantList: {

    }, 
    sensorDataArea: {
        backgroundColor: "#252525"
    },
    sensorDataItem: {
        backgroundColor: "#EDEEEC",
        flexDirection: 'row'
    }
})