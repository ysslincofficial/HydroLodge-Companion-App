//Expo Router will be used
//@Jake to create the UI components
//@Julia to do implementation of nav bar

import { View, StyleSheet, Alert, Pressable } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
export default function NavBarClosed({ onOpen }) {
  const router = useRouter();
  const pathname = usePathname();

  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const localStyles = StyleSheet.create({
    navbar: {
      backgroundColor: "#bebebe",
      height: height * 0.07,
      width: width * 0.98,
      borderRadius: 10,
      zIndex: 1,
      position: "absolute",
      top: insets.top,
      alignSelf: "center",
    },
    container: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: height * 0.025,
      paddingHorizontal: 18,
      paddingTop: height * 0.045,
    },
    icon: {
      height: height * 0.055,
    },
    backButton: {
      width: height * 0.06,
      paddingLeft: 18,
    },
  });

  return (
    <View style={localStyles.navbar}>
      <View style={localStyles.container}>
        <AntDesign
          name="menu"
          size={30}
          style={localStyles.icon}
          color="black"
          onPress={onOpen}
        />
        <Pressable
          onPress={() => {
            router.navigate("/screens/plant-monitoring/user-level/user-units");
          }}
        >
          <FontAwesome6
            name="leaf"
            size={30}
            color="black"
            style={localStyles.icon}
          />
        </Pressable>
        <Pressable
          onPress={() => {
            router.navigate("/screens/articles/articles-home");
          }}
        >
          <FontAwesome6
            name="book-open"
            size={30}
            color="black"
            style={localStyles.icon}
          />
        </Pressable>
        <Pressable
          onPress={() => {
            router.navigate("/screens/events");
          }}
        >
          <FontAwesome6
            name="calendar-days"
            size={30}
            color="black"
            style={localStyles.icon}
          />
        </Pressable>
        <Pressable
          onPress={() => {
            router.navigate("/screens/kids-corner");
          }}
        >
          <FontAwesome6
            name="child-reaching"
            size={30}
            color="black"
            style={localStyles.icon}
          />
        </Pressable>
      </View>
      <View>
        {pathname !== "/screens/landing" && (
          <FontAwesome6
            name="arrow-left"
            size={40}
            color="black"
            style={localStyles.backButton}
            onPress={router.back}
          />
        )}
      </View>
    </View>
  );
}
