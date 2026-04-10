import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";

export default function ButtonDefault({ text, onPress, disabled = false }) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={!disabled ? styles.button : styles.disabledButton}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
