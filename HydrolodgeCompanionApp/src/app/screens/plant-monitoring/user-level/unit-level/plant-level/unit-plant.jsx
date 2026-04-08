import NavBar from '@/src/components/nav-bar/nav-bar'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Route } from 'expo-router/build/Route'
import { View, Text, Button, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import style from '@/src/style'
import ProgressBar from '@/src/components/progress-bar'
import DeleteButton from '@/src/components/buttons/delete-button'
import { useEffect } from 'react'
import DeletePlant from './delete-plant'

export default function UnitPlant() {
    const router = useRouter()

    const { lodgeName, plantID, plantName } = useLocalSearchParams()
    const growthStage = {
        number: 3,
        name: "Vegetative",
        daysUntilNext: 10,
        description: "The vegetative stage is the time when a plant focuses all its energy on growing strong stems and plenty of green leaves. During this phase, the plant works hard to soak up sunlight and nutrients to build the \"body\" it needs to stay healthy. It is a period of fast physical growth where the plant gets much bigger but hasn't started making flowers or seeds yet."
    }

    const navigateToDeletePlantView = () => {
        router.navigate({
            pathname: '/screens/plant-monitoring/user-level/unit-level/plant-level',
            params: {
                plantID: plantID
            }
        }) // pass id for use in delete call
    }

    return (
        <SafeAreaView style={{flex:1, alignItems: 'center'}}>
            <NavBar />
            <View style={{flex:1, alignItems: 'flex-start', marginTop: 100}}>
                <View style={{flex:1, alignItems: 'center', alignSelf: 'center'}}>
                    <Text style={[style.headerDefault]}>{lodgeName}</Text>
                    <Text style={[style.headerDefault]}>{plantName}</Text>
                    <Text style={[style.bodyText]}>Plant Description</Text>
                </View>
            </View>
            <View style={[{alignItems: 'center'}, localStyles.growthProgressSection]}>
                <Text style={[style.headerDefault]}>Growth Progress</Text>
                <ProgressBar stage={growthStage.number} />
                <View style={{flex: 1, flexDirection:"row", width: 300}}>
                    <View style={{alignSelf: 'center', flex: 1}}>
                        <Text style={localStyles.growthProgressSectionText}>Stage {growthStage.number}:</Text>
                        <Text style={localStyles.growthProgressSectionText}>{growthStage.name}</Text>
                    </View>
                    <View style={{alignSelf: 'center', flex: 1}}>
                        <View style={localStyles.predictionSection}>
                            <Text style={[localStyles.growthProgressSectionText, localStyles.predictionText]}>{growthStage.daysUntilNext} DAYS</Text>
                            <Text style={[localStyles.growthProgressSectionText, localStyles.predictionText]}>UNTIL NEXT</Text>
                        </View>
                    </View>
                </View>
                <View style={{flex:1}}>
                    <Text>{growthStage.description}</Text>
                </View>
            </View>
            <View style={{flex:1, alignItems: 'flex-end'}}>
                <View style={localStyles.deleteButtonSection}>
                    <DeleteButton text="DELETE PLANT" onPress={() => router.navigate('./delete-plant')}/>
                </View>
            </View>
        </SafeAreaView>
    )
}

const localStyles = StyleSheet.create({
    growthProgressSection : {
        // backgroundColor: '#EDEEEC',
        backgroundColor: '#dadada',
        width: 350,
        padding: 25,
        borderRadius: 10,
        height: '50%'
        // flex: 1
    },
    growthProgressSectionText: {
        fontSize: 22,
        fontFamily: 'sans-serif',
        textAlign: 'left',
        fontWeight: 'bold'
    },
    deleteButtonSection: {
        flex:1, 
        flexDirection: 'row', 
        alignItems: 'flex-start', 
        paddingTop: 50
    },
    predictionSection: {
        backgroundColor: '#252525',
        borderRadius: 20,
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 10,
        paddingRight: 10,
    },
    predictionText: {
        fontSize: 18,
        color: '#F7F5F3',
        textAlign: 'center'
    }
})