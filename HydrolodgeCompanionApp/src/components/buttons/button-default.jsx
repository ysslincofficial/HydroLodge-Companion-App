import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';

export default function ButtonDefault({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.button}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
