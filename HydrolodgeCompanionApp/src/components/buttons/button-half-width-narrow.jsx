import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function ButtonHalfWidthNarrow({ text, onPress,style }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      paddingVertical: 5,
      paddingHorizontal: 15,
      width: width * 0.46,
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button,style]}>
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
