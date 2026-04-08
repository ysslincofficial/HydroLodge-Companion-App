import { ScrollView, Text, View, Image,Alert} from 'react-native';
import PasswordTextInput from '../../../components/input-fields/password-text-input'
import EmailTextInput from '../../../components/input-fields/email-text-input'
import { useState } from 'react';
import ButtonQuarterWidth from '../../../components/buttons/button-quarter-width';
import styles from '../../../style'
import { StyleSheet } from 'react-native';
import ButtonHalfWidth from '../../../components/buttons/button-half-width';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router'

// NOTE: need to have 'react-native-keyboard-controller' package so that the keyboard doesnt cover the input fields when typing

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const logIn = async (e) => { 
        e.preventDefault();
        const dataToSend = [email, password];

        try {
            const response = await fetch('API ENDPOINT HERE', {
                method: 'POST',
                headers: {'Content-Type': 'application/json',},
                body: JSON.stringify({ myDataArray: dataToSend }),
            });
            const result = await response.json();
            console.log("Success:", result);
        } 
        catch (error) {
            console.error("couldn't send data:", error);
        }
    };


    return (
        <SafeAreaView>
        <View style={{height: '100%', justifyContent: "center", alignItems: "center", backgroundColor: '#F7F5F3'}}>
        <Text style={styles.headerDefault}>HYDROLODGE {"\n"}COMPANION APP</Text>
        <Image style={localStyles.logo} source={require('../../../../assets/images/yssl-logo.png')}/>
        
        <Text style={styles.fieldNames}> Email:</Text>
        <EmailTextInput value={email} onChange={(e) => setEmail(e.target.value)} />

        <Text style={styles.fieldNames}>Password:</Text>
        <PasswordTextInput value={password} onChange={(e) => setPassword(e.target.value)}/>
        <ButtonHalfWidth text="LOG IN" onPress={() => router.navigate('/screens/landing')}/>

    
    <View style={{flexDirection: 'row', alignItems: 'center', gap: 150, backgroundColor: '#F7F5F3',paddingTop: 60, padding: 10}}>
        <View>
        <Text style={{color: 'blue', textDecorationLine: 'underline'}}
              onPress={() => Alert.alert('Forgot password title','This will bring you to a Password Reset Form')}>
              Forgot Password?
        </Text>
        </View>
        <ButtonQuarterWidth text="REGISTER" onPress={() => router.navigate('/screens/account/registration-page')}/>
    </View>
    </View>
    </SafeAreaView>
    );}

    const localStyles = StyleSheet.create({
        logo:{
            width: 200,
            height: 200
        },
    });