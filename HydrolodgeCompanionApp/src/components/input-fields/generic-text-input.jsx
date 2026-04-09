import { useState } from "react";
import { TextInput, StyleSheet, Text } from "react-native";
import styles from "../../style";
// Code template pulled from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function GenericTextInput({ placeholder }) {
  const [inputValue, setInputValue] = useState("");

  //include error message handling function here

  /* Password input field */
  return (
    <TextInput
      style={styles.input}
      inputMode="text"
      placeholder={placeholder}
      value={inputValue}
      onChangeText={setInputValue} // Update inputValue state on change
    />
  );
}

const localStyles = StyleSheet.create({});
