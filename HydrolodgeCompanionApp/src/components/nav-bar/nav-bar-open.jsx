
import {View, StyleSheet, Alert} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import ButtonFullWithIcon from '../buttons/button-full-width-with-icon';
import { usePathname, useRouter } from 'expo-router';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function NavBarOpen({onClose}){
    const router = useRouter()
    const pathname = usePathname()

    async function logOut() {
        console.log("logOut()")
        await AsyncStorage.clear()
        router.replace('/screens/account/login-page')
    }
    const handleHomePress = () => {
        if (pathname === '/screens/landing') {
            onClose();
        } else {
            router.navigate('/screens/landing');
        }
    };
    

    return(
        <View style={localStyles.navbarOpen}>
            <AntDesign name="menu" size={30} style={localStyles.menuButton} color="black" onPress={onClose}/>
            <View style={localStyles.container}>
            
                       <ButtonFullWithIcon text="Home" onPress={handleHomePress} iconName="house"/>
                
                <ButtonFullWithIcon text="Lodges" onPress={() => {router.navigate('/screens/plant-monitoring/user-level/user-units');onClose();}} iconName="leaf"/>
                <ButtonFullWithIcon text="Education" onPress={() => {router.navigate('/screens/articles/articles-home');onClose();}} iconName="book-open"/>
                <ButtonFullWithIcon text="Upcoming Events Calendar" onPress={() => {router.navigate('/screens/events');onClose();}} iconName="calendar-days"/>
                <ButtonFullWithIcon text="Kidz Corner" onPress={() => {router.navigate('/screens/kids-corner');onClose();}} iconName="child-reaching"/>
                <ButtonFullWithIcon text="Account Information" onPress={() => {router.navigate('/screens/account/account-information');onClose();}} iconName="circle-info"/>
            </View>
            <View style={localStyles.logOut}>
                <ButtonFullWithIcon text="Logout" onPress={() => {logOut();onClose();}} iconName="door-open" style={localStyles.logOut}/>
            </View>
       
        </View>
    )
}

const localStyles = StyleSheet.create({
    navbarOpen: {
        position: 'absolute',
        backgroundColor: '#dadada',
        height: 650,
        width: '100%',
        borderRadius: 10,
        top: 50,
        left: 0,
        right: 0,
        zIndex: 10,
    },
    container:{
        height: 400,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 7
    },
    icon:{
        height: 50,
    },
    menuButton:{
        padding: 20,
        paddingTop: 15
    },
    logOut:{
        paddingTop: 100,
        alignItems: 'center'
    }
})