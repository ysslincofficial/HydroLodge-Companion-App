import NavBar from "@/src/components/nav-bar/nav-bar";
import { useRouter } from "expo-router";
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
import ButtonFull from "@/src/components/buttons/button-full-width";
import AddButton from "@/src/components/buttons/add-button";
import { FlatList } from "react-native";

export default function UserUnits() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    lodgeList: {
      minHeight: height * 0.6,
      backgroundColor: "#dadada",
      marginBottom: insets.bottom,
      padding: 10,
      borderRadius: 10,
      marginTop: insets.top,
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "center",
      gap: height * 0.03,
    },
  });
  return (
    <SafeAreaView>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text
          style={[
            style.headerDefault,
            { textAlign: "center", marginTop: insets.top },
          ]}
        >
          User Lodges
        </Text>
        {/* TODO: (?) change this list into a flatlist? */}
        <View style={localStyles.lodgeList}>
          <ButtonFull
            text="Lodge 1"
            onPress={() =>
              router.navigate(
                "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
              )
            }
          />
          <ButtonFull
            text="Lodge 2"
            onPress={() =>
              router.navigate(
                "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
              )
            }
          />
          <ButtonFull
            text="Lodge 3"
            onPress={() =>
              router.navigate(
                "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
              )
            }
          />
          <ButtonFull
            text="Kitchen Lodge"
            onPress={() =>
              router.navigate(
                "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
              )
            }
          />
          <ButtonFull
            text="Lodge 4"
            onPress={() =>
              router.navigate(
                "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
              )
            }
          />
          <AddButton
            onPress={() =>
              router.navigate("/screens/plant-monitoring/user-level/add-unit")
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
