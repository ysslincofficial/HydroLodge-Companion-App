import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function SearchButton({ onPress }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      paddingVertical: 10,
      paddingHorizontal: 1,
      elevation: 1,
      width: width * 0.2,
      height: height * 0.06,
    },
  });
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={styles.buttonText}>Search</Text>
      </View>
    </TouchableOpacity>
  );
}
