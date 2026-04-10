import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import styles from "../style";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function ArticlePreviewCard({ title, bodyText, onPress }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const localStyles = StyleSheet.create({
    button: {
      paddingVertical: 10,
      paddingHorizontal: 10,
      width: 350,
      alignItems: "center",
    },
    icon: {
      resizeMode: "center",
    },
    articleText: {
      backgroundColor: "#F7F5F3",
      width: 325,
      borderRadius: 10,
      padding: 15,
      marginTop: 5,
    },
  });

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={[styles.headerDefault, { fontSize: 30 }]}>{title}</Text>
        <Text style={[styles.bodyText, localStyles.articleText]}>
          {bodyText}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
