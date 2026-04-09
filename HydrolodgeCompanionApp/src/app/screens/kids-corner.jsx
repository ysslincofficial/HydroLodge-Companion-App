import { useRouter } from 'expo-router'
import { View, Text, Button,Image, useWindowDimensions } from 'react-native'
import NavBar from '@/src/components/nav-bar/nav-bar'
import styles from '../../style'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native'

export default function KidsCorner() {
    const router = useRouter()
    const insets = useSafeAreaInsets();
    const height = useWindowDimensions().height;
    const width = useWindowDimensions().width;
    
    const localStyles = StyleSheet.create({
        bodyText:{
            marginTop: insets.bottom, alignSelf: 'center', fontWeight: 'bold'
        },
        image:{
            marginTop: insets.bottom, 
            width: width*0.8, 
            height: height*0.4, 
            resizeMode:'cover', 
            alignSelf: 'center',
            borderColor: 'black',
            borderWidth: 5}
    })
    return (
        <SafeAreaView>
            <NavBar/>
            <View style={{marginTop: insets.top}}>
                <Text style={[styles.headerDefault,{marginTop: insets.top}]}>Kidz Corner</Text>
                {/* TODO: replace the kidz corner image with a) cropped out title OR b) actual elements */}
                <Image style={localStyles.image}source={require('../../../assets/images/milky-the-mouse.jpg')}/>
                <Text style={[styles.headerDefault,{marginTop: insets.bottom}]}>COMING SOON!</Text>
                <Text style={[styles.bodyText,localStyles.bodyText]}>Text goes here</Text>
                
        </View>
        </SafeAreaView>
    ) 
}