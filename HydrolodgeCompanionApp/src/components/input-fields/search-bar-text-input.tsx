import {useState} from 'react';
import {TextInput, StyleSheet, Text, View} from 'react-native';
import SearchButton from '../buttons/search-button';
import styles from '../../style'


export default function SearchBarTextInput(){
const [inputValue, setInputValue] = useState('');

/* Password input field */
return(
<View style={localStyles.container}>
  <TextInput
    style={[localStyles.input]}
    inputMode='text'
    placeholder="Search Articles Here"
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
        marginBottom: 16, 
        backgroundColor: '#fff'
  },
  container:{
    flex: 1,
    padding: 5,
    gap: 5,
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignContent: 'center'
  }
})