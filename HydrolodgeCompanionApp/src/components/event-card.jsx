import { StyleSheet, TouchableOpacity, Text, View, useWindowDimensions } from "react-native";
import styles from "../style";
import ButtonQuarterWidth from "./buttons/button-quarter-width";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function EventCard({ date, bodyText, onPress,disabled }) {
const insets = useSafeAreaInsets();
const height = useWindowDimensions().height;
const width = useWindowDimensions().width;
const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: width*.85,
    alignItems: "center",
    backgroundColor: "#dadada",
    flexDirection: "row",
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'center',
    borderWidth: 0
  },
  leftContainer: {
    flex: 1,
    flexDirection: "column",
  },
  eventText: {
    borderRadius: 10,
    width: width*.6,
    paddingHorizontal: 10
  },
  date: {
    borderRadius: 10,
    backgroundColor: "#F7F5F3",
    width: width*0.23,
    padding: 5,
  },
});
  return (
    <View style={[styles.button, localStyles.button]}>
      <View style={styles.leftContainer}>
        <Text style={[styles.headerDefault, localStyles.date]}>{date}</Text>
        <ButtonQuarterWidth text="MORE INFO/REGISTER" onPress={onPress} disabled={disabled} />
      </View>
      <Text style={[styles.bodyText, localStyles.eventText]}>{bodyText}</Text>
    </View>
  );
}

