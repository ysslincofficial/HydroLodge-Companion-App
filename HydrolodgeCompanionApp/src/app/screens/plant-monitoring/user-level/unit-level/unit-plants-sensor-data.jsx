import NavBar from '@/src/components/nav-bar/nav-bar'
import { useNavigation, useRouter } from 'expo-router'
import { View, Text, Button, ScrollView, FlatList, StyleSheet, useWindowDimensions } from 'react-native'
import style from '@/src/style'
import LayerSelectionBar from '@/src/components/layer-selection-bar'
import { SafeAreaView } from 'react-native-safe-area-context'
import ButtonFullWithIcon from '@/src/components/buttons/button-full-width-with-icon'
import StopLightBox from '@/src/components/stop-light-box'
import { Background } from '@react-navigation/elements'
import { useState, useEffect } from 'react'
import AddButton from '@/src/components/buttons/add-button'
import SensorDataItem from '@/src/components/sensor-data-item'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import DeleteButton from '@/src/components/buttons/delete-button'

export default function UnitPlantsSensorData() {
    const insets = useSafeAreaInsets()
    /**
     * Seed data for lodge name
     */
    const lodgeName = "Lodge 1"
    /**
     * Seed data for demo purposes
     */
    const sensorDataSeed = [
        {
            metricName: "Water Level",
            sensorReading: "Moderate",
            sensorData: "50",
            ranking: 2
        },
        {
             metricName: "Temperature",
            sensorReading: "Good",
            sensorData: "23°C",
            ranking: 1
        },
        {
             metricName: "Humidity",
            sensorReading: "Moderate",
            sensorData: "50%",
            ranking: 2
        },
        {
             metricName: "ph Level",
            sensorReading: "Good",
            sensorData: "6.2",
            ranking: 1
        },
        {
            metricName: "Saturation",
            sensorReading: "Very Dry",
            sensorData: "30",
            ranking: 3
        }
    ]

    // text={item.metricName} sensorReading={item.sensorReading} sensorData={item.sensorData} ranking={item.ranking}
    /**
     * Seed data for demo purposes
     */
    const plantsTop = [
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
            PlantName: "Onion 2",
            CreationDate: "2025-04-05"
        }
    ]
    /**
     * Seed data for demo purposes
     */
    const plantsMiddle = [
        {
            PlantID: 1,
            PlantName: "Ginger",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 2,
            PlantName: "Garlic",
            CreationDate: "2025-04-05"
        }
    ]
    /**
     * Seed data for demo purposes
     */
    const plantsBottom = [
        {
            PlantID: 1,
            PlantName: "Radish",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 2,
            PlantName: "Potato",
            CreationDate: "2025-04-05"
        },
        {
            PlantID: 3,
            PlantName: "Potato 2",
            CreationDate: "2025-04-05"
        }
    ]
    /**
     * Used to route between screens
     */
    const router = useRouter()
    /**
     * List of plants
     */
    const [currentList, setCurrentList] = useState(plantsTop)
    /**
     * Sensor data
     */
    const [sensorData, setSensorData] = useState({})

    /**
     * Set up the sensor data object with additional "ranking" key to set the StopLightBoxes up correctly.
     * Activates only on the first render
     * TODO: make it load when the page is exited and returned to
     * TODO: make the sensor data components use the output of this effect instead of the hardcoded values
     */
    useEffect(() => {
        const keys = Object.keys(sensorDataSeed)
        const sensorDataNew = sensorDataSeed
        keys.forEach(i => {
            switch (sensorDataSeed[i].sensorReading) {
                case "Good":
                    sensorDataNew[i].ranking = 1
                    break
                case "Moderate":
                    sensorDataNew[i].ranking = 2
                    break
                case "Bad":
                    sensorDataNew[i].ranking = 3
                    break
            }
        })
        setSensorData(sensorDataNew)
    }, [])

    /**
     * Handles the changing of lists of plants by layer
     * @param {String} layer the current layer to display, must be "Top", "Middle", or "Bottom"
     */
    const onLayerChange = (layer) => {
        if (layer === "Top") {
            setCurrentList(plantsTop)
        }
        else if (layer === "Middle") {
            setCurrentList(plantsMiddle)
        }
        else if (layer === "Bottom") {
            setCurrentList(plantsBottom)
        }
    }

    /**
     * If the list has 5 plants in it, no more plants can be added
     */
    const includeAddPlantButton = currentList.length < 5 ? true : false

    /**
     * Callback for navigation to avoid rendering bug
     * @param {*} id 
     */
    const navigateToPlantView = (id) => {
        router.navigate({
            pathname: '/screens/plant-monitoring/user-level/unit-level/plant-level/unit-plant',
            params: {
                lodgeName: lodgeName,
                plantID: id,
                plantName: currentList[id - 1].PlantName
            }
        }) // pass id for use in effect
    }

      const height = useWindowDimensions().height;
      const width = useWindowDimensions().width;
      const localStyles = StyleSheet.create({
        layerSelectionBar: {
          marginBottom: insets.bottom,
        },
        plantList: {
          minHeight: height*0.44,
          backgroundColor: "#dadada",
          marginBottom: insets.bottom,
          padding: 10,
          borderRadius: 10,
          marginTop: height*0.02
        },
        sensorDataArea: {
          backgroundColor: "#252525",
          padding: 15,
          width: width*0.975,
          borderRadius: 10,
        },
      });
    return (
        <SafeAreaView>
            <NavBar />
            <ScrollView contentContainerStyle={{alignItems:'center', marginTop: insets.top, paddingBottom: insets.top}}>
                <Text style ={[style.headerDefault,{marginTop: insets.top}]}>{lodgeName}</Text>
                <LayerSelectionBar onChange={onLayerChange} style={localStyles.layerSelectionBar}/>
                {/* the flatlist will likely have scrolling disabled, see https://www.w3tutorials.net/blog/error-virtualizedlists-should-never-be-nested-inside-plain-scrollviews-with-the-same-orientation/*/}
                <FlatList 
                    data={currentList}
                    renderItem={({item}) => <ButtonFullWithIcon text={item.PlantName} onPress={() => {navigateToPlantView(item.PlantID)}}/>}
                    keyExtractor={item => item.PlantID}
                    scrollEnabled={false}
                    ListFooterComponent={includeAddPlantButton ? // only include the add plant button if there are less than 5 slots left
                        <AddButton 
                            onPress={() => {router.navigate("/screens/plant-monitoring/user-level/unit-level/add-plant")}}
                        /> 
                        : undefined} 
                    style={localStyles.plantList}
                />

                {/* Sensor Data FlatList  */}
                <FlatList 
                    data={sensorDataSeed}
                    renderItem={({item}) => <SensorDataItem text={item.metricName} sensorReading={item.sensorReading} sensorData={item.sensorData} ranking={item.ranking}/>}
                    // keyExtractor={item => item.sensorDataSeed} //what to put here
                    scrollEnabled={false}
                    style={localStyles.sensorDataArea}
                />
                <View style={{flex:1, alignItems: 'flex-end',marginTop:insets.top}}>
                <View style={localStyles.deleteButtonSection}>
                    <DeleteButton text="DELETE LODGE" onPress={() => {router.navigate("/screens/plant-monitoring/user-level/user-units")}}/>
                </View>
            </View>
            </ScrollView>
                <NavBar />
        </SafeAreaView>
    )
}

