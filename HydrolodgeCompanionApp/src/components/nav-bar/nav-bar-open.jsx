import { View, StyleSheet, Alert, useWindowDimensions } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import ButtonFullWithIcon from "../buttons/button-full-width-with-icon";
import { usePathname, useRouter } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function NavBarOpen({ onClose }) {
  const router = useRouter();
  const pathname = usePathname();

  async function logOut() {
    console.log("logOut()");
    await AsyncStorage.clear();
    router.replace("/screens/account/login-page");
  }
  const handleHomePress = () => {
    if (pathname === "/screens/landing") {
      onClose();
    } else {
      router.navigate("/screens/landing");
    }
  };

  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    navbarOpen: {
      position: "absolute",
      backgroundColor: "#dadada",
      height: height * 0.83,
      width: width,
      borderRadius: 10,
      alignSelf: "center",
      zIndex: 10,
    },
    container: {
      height: height * 0.475,
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 7,
    },
    menuButton: {
      padding: width * 0.055,
      paddingTop: width * 0.035,
    },
    logOut: {
      paddingTop: height * 0.12,
      alignItems: "center",
    },
  });
  return (
    <SafeAreaView style={localStyles.navbarOpen}>
      <AntDesign
        name="menu"
        size={30}
        style={localStyles.menuButton}
        color="black"
        onPress={onClose}
      />
      <View style={localStyles.container}>
        <ButtonFullWithIcon
          text="Home"
          onPress={handleHomePress}
          iconName="house"
        />
        <ButtonFullWithIcon
          text="Lodges"
          onPress={() => {
            router.navigate("/screens/plant-monitoring/user-level/user-units");
            onClose();
          }}
          iconName="leaf"
        />
        <ButtonFullWithIcon
          text="Education"
          onPress={() => {
            router.navigate("/screens/articles/articles-home");
            onClose();
          }}
          iconName="book-open"
        />
        <ButtonFullWithIcon
          text="Upcoming Events Calendar"
          onPress={() => {
            router.navigate("/screens/events");
            onClose();
          }}
          iconName="calendar-days"
        />
        <ButtonFullWithIcon
          text="Kidz Corner"
          onPress={() => {
            router.navigate("/screens/kids-corner");
            onClose();
          }}
          iconName="child-reaching"
        />
        <ButtonFullWithIcon
          text="Account Information"
          onPress={() => {
            router.navigate("/screens/account/account-information");
            onClose();
          }}
          iconName="circle-info"
        />
      </View>
      <View style={localStyles.logOut}>
        <ButtonFullWithIcon
          text="Logout"
          onPress={() => {
            logOut();
            onClose();
          }}
          iconName="door-open"
          style={localStyles.logOut}
        />
      </View>
    </SafeAreaView>
  );
}
