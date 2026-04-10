import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import styles from "../../style";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ButtonFullWithIcon({ text, iconName, onPress }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  // when using global and local styles syntax is style = [styles.button, localStyle.button] (2nd style will override conflicts)
  const localStyles = StyleSheet.create({
    button: {
      width: width * 0.93,
      height: height * 0.07,
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
      margin: 5,
      alignSelf: "center",
    },
    buttonText: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
      fontSize: 18,
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <FontAwesome6
          name={iconName}
          size={24}
          color="black"
          style={localStyles.icon}
        />
        <Text style={[styles.buttonText, localStyles.buttonText]}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
