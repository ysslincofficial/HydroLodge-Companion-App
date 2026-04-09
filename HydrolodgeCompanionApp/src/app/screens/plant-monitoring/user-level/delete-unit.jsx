import NavBar from "@/src/components/nav-bar/nav-bar";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Route } from "expo-router/build/Route";
import {
  View,
  Text,
  Button,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import style from "@/src/style";
import ProgressBar from "@/src/components/progress-bar";
import DeleteButton from "@/src/components/buttons/delete-button";
import { useEffect } from "react";
import ButtonQuarterWidth from "@/src/components/buttons/button-quarter-width";
import ButtonHalfWidth from "@/src/components/buttons/cancel-button";
import CancelButton from "@/src/components/buttons/cancel-button";
import PasswordTextInput from "@/src/components/input-fields/password-text-input";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function DeleteUnit() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const { lodgeName, lodgeID } = useLocalSearchParams();
  const localStyles = StyleSheet.create({
    deletionWordsSection: {
      backgroundColor: "#dadada",
      width: width * 0.9,
      padding: 25,
      borderRadius: 10,
      height: height * 0.5,
      marginTop: insets.top,
      alignSelf: "center",
    },
    deleteButtons: {
      flexDirection: "row",
      justifyContent: "space-evenly",
      width: width,
      position: "absolute",
      bottom: insets.top,
    },
    backButton: {
      width: 50,
      paddingLeft: 18,
    },
  });
  return (
    <SafeAreaView style={{ flex: 1, marginTop: insets.top }}>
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
        <Text style={[style.headerDefault]}>{lodgeID} {lodgeName}</Text>
        <Text style={{ fontWeight: "bold", fontSize: 20, textAlign: "center" }}>
          {"\n"}
          {"\n"}
          {"\n"}You are deleting {lodgeID} {lodgeName}. This action cannot be reversed and
          ALL data related to this plant will be removed. Are you sure you want
          to proceed?
        </Text>
      </View>

      <View style={localStyles.deleteButtons}>
        <CancelButton text="CANCEL" onPress={() => router.back()} />
        <DeleteButton text="DELETE LODGE" onPress = {()=>router.navigate('/screens/plant-monitoring/user-level/user-units')}/>
      </View>
    </SafeAreaView>
  );
}
