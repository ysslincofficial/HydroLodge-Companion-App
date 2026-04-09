import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';

export default function ButtonDefault({ text, onPress,disabled}) {
  if(arguments.length < 2){
    disabled = false
  }
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={styles.button}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
