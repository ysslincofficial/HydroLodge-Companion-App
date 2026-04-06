import { StyleSheet } from "react-native"
import { View, Text } from "react-native"
import StopLightBox from "./stop-light-box"

export default function SensorDataItem({text, sensorData, sensorReading, ranking}) {
    return (
        <View style={localStyles.sensorDataItem}>
            <View style={{flex: 1, alignItems: 'flex-start'}}>
                <View style={{alignSelf: 'center'}}>
                    <Text>{text}</Text>
                </View>
            </View>
            <View style={{flex: 1, alignItems: 'center'}}>
                <StopLightBox text={sensorData} ranking={ranking} />
            </View>
            <View style={{flex: 1, alignItems: 'flex-end'}}>
                <View style={{alignSelf: 'center'}}>
                    <Text>{sensorReading}</Text>
                </View>
            </View>
        </View>
    )
}

const localStyles = StyleSheet.create({
    sensorDataItem: {
        backgroundColor: "#EDEEEC",
        flexDirection: 'row',
        margin: 10,
        borderRadius: 10,
        alignItems: 'center'
    }
})