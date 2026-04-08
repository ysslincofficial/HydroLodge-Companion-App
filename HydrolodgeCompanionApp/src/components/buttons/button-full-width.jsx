
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';


export default function ButtonFull({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button,localStyles.button]}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

// when using global and local styles syntax is style = [styles.button, localStyle.button] (2nd style will override conflicts)
const localStyles = StyleSheet.create({
  button: {
    width: 400,
    height: 60,
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },

});