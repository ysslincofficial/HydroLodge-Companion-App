import {useState} from 'react';
import {TextInput, StyleSheet, Text} from 'react-native';
import styles from '../../style'
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function EmailTextInput(){
const [email, setEmail] = useState('');

//include error message handling function here

/* Password input field */
return(<><TextInput
    style={styles.input}
    inputMode='email'
    placeholder="Enter your email"
    value={email}
    onChangeText={setEmail} // Update password state on change
/><Text style={styles.errorMessage}>Error Message Goes Here.</Text></>)
}

const localStyles = StyleSheet.create({
 
})