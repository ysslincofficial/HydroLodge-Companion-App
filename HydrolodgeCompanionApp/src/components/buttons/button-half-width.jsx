import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function ButtonHalfWidth({ text, onPress, disabled = false }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      width: width * 0.46,
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={
          !disabled
            ? [styles.button, localStyles.button]
            : [styles.disabledButton, localStyles.button]
        }
      >
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
