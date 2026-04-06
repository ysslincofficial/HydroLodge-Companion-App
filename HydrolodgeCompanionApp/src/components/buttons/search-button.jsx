
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';

export default function SearchButton({onPress}) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={styles.buttonText}>Search</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 1,
    elevation: 1,
    width: 70,
    height: 50
  },
});