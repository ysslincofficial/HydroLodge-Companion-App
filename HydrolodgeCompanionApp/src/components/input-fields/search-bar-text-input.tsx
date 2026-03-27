import {useState} from 'react';
import {TextInput, StyleSheet, Text, View} from 'react-native';
import SearchButton from '../buttons/search-button';
import styles from '../../style';
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function SearchBarTextInput(){
const [inputValue, setInputValue] = useState('');

/* Password input field */
return(<View style={localStyles.container}><TextInput
    style={[styles.input,localStyles.input]}
    inputMode='text'
    placeholder="Search Articles Here"
    value={inputValue}
/><SearchButton onPress={setInputValue}/></View>)
}

const localStyles = StyleSheet.create({
  input: {
        width: 250
  },
  container:{
    flex: 1,
    padding: 5,
    gap: 10,
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignContent: 'center'
  }
})