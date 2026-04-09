import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import styles from "../style";
import ButtonQuarterWidth from "./buttons/button-quarter-width";

export default function EventCard({ date, bodyText, onPress }) {
  return (
    <View style={[styles.button, localStyles.button]}>
      <View style={styles.leftContainer}>
        <Text style={[styles.headerDefault, localStyles.date]}>{date}</Text>
        <ButtonQuarterWidth text="MORE INFO/REGISTER" onPress={onPress} />
      </View>
      <Text style={[styles.bodyText, localStyles.eventText]}>{bodyText}</Text>
    </View>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 350,
    alignItems: "center",
    backgroundColor: "#dadada",
    flex: 1,
    flexDirection: "row",
    marginTop: 10,
    marginBottom: 10,
  },
  leftContainer: {
    flex: 1,
    flexDirection: "column",
  },
  eventText: {
    borderRadius: 10,
    padding: 15,
    marginTop: 5,
    marginLeft: 5,
    width: 215,
  },
  date: {
    borderRadius: 10,
    backgroundColor: "#F7F5F3",
    width: 100,
    padding: 10,
  },
});
