
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';

export default function CancelButton({ onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.button}>
        <Text style={styles.buttonText}>CANCEL</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({

});