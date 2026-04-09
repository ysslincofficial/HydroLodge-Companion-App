import { StyleSheet, TouchableOpacity, Text, View, Image } from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function LandingPageTile({ text, iconName, onPress }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      paddingVertical: 10,
      paddingHorizontal: 10,
      width: width * 0.37,
      height: width * 0.37,
      alignItems: "center",
      justifyContent: "center",
    },
    icon: {
      resizeMode: "center",
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <FontAwesome6
          name={iconName}
          size={85}
          color="black"
          style={localStyles.icon}
        />
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
