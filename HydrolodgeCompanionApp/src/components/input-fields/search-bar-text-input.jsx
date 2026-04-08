import {useState} from 'react';
import {TextInput, StyleSheet, Text, View} from 'react-native';
import SearchButton from '../buttons/search-button';
import styles from '../../style'


export default function SearchBarTextInput({searchItem}){
const [inputValue, setInputValue] = useState('');

const searchPlaceholder = "Search " + searchItem + " Here"

/* Password input field */
return(
<View style={localStyles.container}>
  <TextInput
    style={[localStyles.input]}
    inputMode='text'
    placeholder={searchPlaceholder}
    value={inputValue}
/><SearchButton onPress={setInputValue}/></View>)
}

const localStyles = StyleSheet.create({
  input: {
        width: 300,
        height: 50,
        borderWidth: 1, 
        padding: 12, 
        fontSize: 16, 
        borderRadius: 8,
        borderColor: '#ddd', 
        backgroundColor: '#fff'
  },
  container:{
    padding: 5,
    gap: 5,
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignContent: 'center'
  }
})