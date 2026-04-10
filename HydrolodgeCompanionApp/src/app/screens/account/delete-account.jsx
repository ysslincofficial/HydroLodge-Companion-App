import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TextInput,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import style from "@/src/style";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import styles from "../../../style";
import ButtonHalfWidthNarrow from "@/src/components/buttons/button-half-width-narrow";

export default function DeleteAccount() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const [password, setPassword] = useState("");

  async function logOut() {
    console.log("logOut()");
    await AsyncStorage.clear();
    router.replace("/screens/account/login-page");
  }
  const localStyles = StyleSheet.create({
    deletionWordsSection: {
      backgroundColor: "#dadada",
      width: width * 0.9,
      padding: 25,
      borderRadius: 10,
      height: height * 0.24,
      marginTop: insets.top,
      alignSelf: "center",
    },
    deleteButtons: {
      alignSelf: "center",
      gap: insets.top,
      marginTop: insets.bottom,
    },
    backButton: {
      width: width * 0.14,
      paddingLeft: 18,
    },
  });
  return (
    <SafeAreaView style={{ marginTop: insets.top }}>
      <View>
        <FontAwesome6
          name="arrow-left"
          size={40}
          color="black"
          style={localStyles.backButton}
          onPress={router.back}
        />
      </View>
      <View style={{ alignSelf: "center", marginTop: insets.top }}>
        <Text style={[style.headerDefault]}>DELETE A LODGE</Text>
      </View>

      <View style={localStyles.deletionWordsSection}>
        <Text style={{ fontWeight: "bold", fontSize: 20, textAlign: "center" }}>
          You are deleting your account. This action cannot be reversed and ALL
          your data will be removed.
          {"\n\n\n"}Are you sure you want to proceed?
        </Text>
      </View>
      <Text style={[styles.fieldNames, { marginTop: insets.bottom }]}>
        {" "}
        Current Password:{" "}
      </Text>
      <TextInput
        style={[styles.input, { alignSelf: "center" }]}
        secureTextEntry // Hide input text
        placeholder="Enter Your Current Password"
        value={password}
        onChangeText={setPassword} // Update password state on change
      />

      <View style={localStyles.deleteButtons}>
        <ButtonHalfWidthNarrow
          text="DELETE ACCOUNT"
          onPress={() => {
            logOut();
          }}
          style={
            password.length < 8
              ? { backgroundColor: "grey" }
              : { backgroundColor: "red", color: "white" }
          }
        />
        <ButtonHalfWidthNarrow text="CANCEL" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}
