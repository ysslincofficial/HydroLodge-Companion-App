//Expo Router will be used
//@Jake to create the UI components
//@Julia to do implementation of nav bar

import {View, StyleSheet, Alert} from 'react-native'
import { SafeAreaView, useSafeAreaFrame, useSafeAreaInsets } from "react-native-safe-area-context"
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import NavBarOpen from './nav-bar-open';

export default function NavBarClosed({onOpen}){
    const insets = useSafeAreaInsets()
    return(
        <View style={localStyles.navbar}>
        <View style={localStyles.container}>
            <AntDesign name="menu" size={30} style={localStyles.icon} color="black" onPress={onOpen}/>
            <FontAwesome6 name="leaf" size={30} color="black" style={localStyles.icon}/>
            <FontAwesome6 name="book-open" size={30} color="black" style={localStyles.icon}/>
            <FontAwesome6 name="calendar-days" size={30} color="black" style={localStyles.icon}/>
            <FontAwesome6 name="child-reaching" size={30} color="black" style={localStyles.icon}/>
        </View>
    </View>)
}

const localStyles = StyleSheet.create({
    navbar:{
        backgroundColor: 'grey', 
        // put proper grey code in
        height: 60,
        width: 400,
        borderRadius: 10
    },
    container:{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingTop: 40
    },
    icon:{
        height: 50
    }
});

