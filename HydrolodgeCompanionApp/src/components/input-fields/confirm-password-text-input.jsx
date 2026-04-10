import { useState } from "react";
import { TextInput, StyleSheet } from "react-native";
import styles from "../../style";

// TODO: add 'eye' button to hide/show password
// TODO: have logic for confirming password (here or in another file)
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function ConfirmPasswordTextInput() {
  // const [confirmPassword, setConfirmPassword] = useState('');

  /* Password input field */
  return (
    <TextInput
      style={styles.input}
      secureTextEntry // Hide input text
      placeholder="Confirm your password"
    />
  );
}

const localStyles = StyleSheet.create({});
