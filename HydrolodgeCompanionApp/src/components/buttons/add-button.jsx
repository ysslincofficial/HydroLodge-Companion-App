
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';

export default function AddButton({onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.button}>
        <Text style={styles.buttonText}>+</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    borderColor: '#252525',
    borderStyle: "dashed",
    borderWidth: 3,
    paddingVertical: 1,
    paddingHorizontal: 15,
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 15,
    shadowOpacity: 1,
    elevation: 4,
    width: 400
  },
  buttonText: {
    color: '#252525',
    fontWeight: 'bold',
    fontSize: 30,
    textAlign: 'center',
  }
});