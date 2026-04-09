import { useState } from "react";
import { TextInput, StyleSheet } from "react-native";
import styles from "../../style";
// TODO: add 'eye' button to hide/show password
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function PasswordTextInput({ password, onChangeText }) {
  /* Password input field */
  return (
    <TextInput
      style={styles.input}
      secureTextEntry // Hide input text
      placeholder="Enter your password"
      value={password}
      onChangeText={onChangeText} // Update password state on change
    />
  );
}

const localStyles = StyleSheet.create({});
