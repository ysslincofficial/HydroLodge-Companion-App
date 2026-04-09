import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";

export default function DeleteButton({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={[styles.buttonText, localStyles.buttonText]}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  button: {
    backgroundColor: "red",
  },
  buttonText: {
    color: "white",
  },
});
