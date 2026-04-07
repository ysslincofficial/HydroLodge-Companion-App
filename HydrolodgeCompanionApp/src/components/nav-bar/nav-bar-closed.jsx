//Expo Router will be used
//@Jake to create the UI components
//@Julia to do implementation of nav bar

import {View, StyleSheet, Alert, Pressable} from 'react-native'
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { usePathname, useRouter } from 'expo-router';

export default function NavBarClosed({onOpen, backBool}){
    const router = useRouter()
    const pathname = usePathname();

    return(
        <View style={localStyles.navbar}>
            <View style={localStyles.container}>
                <AntDesign name="menu" size={30} style={localStyles.icon} color="black" onPress={onOpen}/>
                <Pressable onPress={() => {router.navigate('/screens/plant-monitoring/user-level/user-units')}}>
                    <FontAwesome6 name="leaf" size={30} color="black" style={localStyles.icon}/>
                </Pressable>
                <Pressable onPress={() => {router.navigate('/screens/articles/articles-home')}}>
                    <FontAwesome6 name="book-open" size={30} color="black" style={localStyles.icon}/>
                </Pressable>
                <Pressable onPress={() => {router.navigate('/screens/events')}}>
                    <FontAwesome6 name="calendar-days" size={30} color="black" style={localStyles.icon}/>
                </Pressable>
                <Pressable onPress={() => {router.navigate('/screens/kids-corner')}}>
                    <FontAwesome6 name="child-reaching" size={30} color="black" style={localStyles.icon}/>
                </Pressable>
            </View>
            <View>
                {pathname !== '/screens/landing' && (
                    <FontAwesome6 name="arrow-left" size={40} color="black" style={localStyles.backButton} onPress={router.back}/>)
                }
            </View>
        </View>
    );
}

const localStyles = StyleSheet.create({
    navbar:{
        backgroundColor: '#EDEEEC', 
        height: 60,
        width: 400,
        borderRadius: 10,
        zIndex: 1,
        position: 'absolute',
        top: 50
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
    },
    backButton:{
        width: 50,
        paddingLeft: 18
    }
});
