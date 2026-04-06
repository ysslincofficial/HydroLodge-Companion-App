
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import styles from '../../style';

export default function AddButton({onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={localStyles.buttonText}>+</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  button: {
    borderStyle: "dashed",
    borderWidth: 3,
    paddingVertical: 1,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    width: 380,
    margin: 5,
  },
  buttonText: {
    color: '#252525',
    fontWeight: 'bold',
    fontSize: 30,
    textAlign: 'center',
  }
});