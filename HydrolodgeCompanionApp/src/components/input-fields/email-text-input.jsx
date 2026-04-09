import { useState } from "react";
import { TextInput, StyleSheet, Text } from "react-native";
import styles from "../../style";
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function EmailTextInput({ email, onChangeText }) {
  //include error message handling function here

  /* Password input field */
  return (
    <>
      <TextInput
        style={styles.input}
        inputMode="email"
        placeholder="Enter your email"
        value={email}
        onChangeText={onChangeText} // Update password state on change
      />
    </>
  );
}

const localStyles = StyleSheet.create({});
