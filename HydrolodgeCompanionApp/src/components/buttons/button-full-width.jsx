import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ButtonFull({ text, onPress }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  // when using global and local styles syntax is style = [styles.button, localStyle.button] (2nd style will override conflicts)
  const localStyles = StyleSheet.create({
    button: {
      width: width * 0.93,
      height: height * 0.07,
      // marginVertical: 20,
      alignItems: "center",
      justifyContent: "center",
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
