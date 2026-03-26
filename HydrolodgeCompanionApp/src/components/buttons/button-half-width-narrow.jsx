
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';

export default function ButtonHalfWidthNarrow({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.button}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    borderColor: '#252525',
    borderWidth: 2,
    paddingVertical: 5,
    paddingHorizontal: 15,
    backgroundColor: '#8DC63F',
    shadowColor: 'black',
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 15,
    shadowOpacity: 1,
    elevation: 4,
    width: 250
  },
  buttonText: {
    color: '#252525',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  }
});