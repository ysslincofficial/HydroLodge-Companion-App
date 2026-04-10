import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function ButtonQuarterWidth({ text, onPress, disabled }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      paddingHorizontal: 5,
      width: width * 0.23,
      marginTop: 10,
      borderRadius: 15
    },
  });
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={[styles.buttonText,{fontSize: 13}]}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
