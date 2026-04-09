import NavBar from "@/src/components/nav-bar/nav-bar";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Route } from "expo-router/build/Route";
import { View, Text, Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import style from "@/src/style";
import ProgressBar from "@/src/components/progress-bar";
import DeleteButton from "@/src/components/buttons/delete-button";
import { useEffect } from "react";
import ButtonQuarterWidth from "@/src/components/buttons/button-quarter-width";
import ButtonHalfWidth from "@/src/components/buttons/cancel-button";
import CancelButton from "@/src/components/buttons/cancel-button";
import PasswordTextInput from "@/src/components/input-fields/password-text-input";

export default function DeleteAccount() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, alignItems: "center" }}>
      <View
        style={{
          flex: 0.5,
          alignItems: "flex-start",
          marginTop: 100,
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F7F5F3",
        }}
      >
        <View style={{ flex: 1, alignItems: "center", alignSelf: "center" }}>
          <Text style={[style.headerDefault]}>DELETE ACCOUNT</Text>
        </View>
      </View>

      <View
        style={[
          { flex: 0.7, alignItems: "center" },
          localStyles.deletionWordsSection,
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{ fontWeight: "bold", fontSize: 25, textAlign: "center" }}
          >
            {"\n"}You are deleting your account. This action cannot be reversed
            and ALL your data will be removed. Are you sure you want to proceed?
          </Text>
        </View>
      </View>

      <View style={[{ flex: 0.8, marginTop: 50 }]}>
        <Text style={style.fieldNames}>Password:</Text>
        <PasswordTextInput />
      </View>

      <View style={localStyles.deleteButtons}>
        <View>
          <DeleteButton text="DELETE ACCOUNT" />
        </View>
        <View>
          <CancelButton text="CANCEL" onPress={() => router.back()} />
        </View>
      </View>
    </SafeAreaView>
  );
}
const localStyles = StyleSheet.create({
  deleteButtons: {
    gap: 70,
    alignContent: "center",
    justifyContent: "center",
    padding: 50,
    display: "flex",
  },
  deletionWordsSection: {
    backgroundColor: "#EDEEEC",
    width: 350,
    padding: 25,
    borderRadius: 10,
    height: "10%",
  },
});
