

import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';


export default function ButtonFullWithIcon({ text, iconName, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button,localStyles.button]}>
         <FontAwesome6 name={iconName} size={24} color="black" style={localStyles.icon}/>
        <Text style={[styles.buttonText,localStyles.buttonText]}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

// when using global and local styles syntax is style = [styles.button, localStyle.button] (2nd style will override conflicts)
const localStyles = StyleSheet.create({
  button: {
    width: 380,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    margin: 5
  },
  buttonText:{
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    fontSize: 18
  }

});
