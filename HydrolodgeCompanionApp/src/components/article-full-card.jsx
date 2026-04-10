import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import styles from "../style";
import { WebView } from "react-native-webview";
import { useSafeAreaInsets } from "react-native-safe-area-context";

//TODO: figure out how to stop autoplay and looping. having issues in emulator
export default function ArticleFullCard({ title, subtitle, bodyText, url }) {
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const localStyles = StyleSheet.create({
    articleCard: {
      paddingVertical: 10,
      paddingHorizontal: 10,
      width: 350,
      alignItems: "center",
      backgroundColor: "#dadada",
      borderWidth: 0,
    },
    icon: {
      resizeMode: "center",
    },
    articleText: {
      backgroundColor: "#F7F5F3",
      borderRadius: 10,
      padding: 15,
      marginTop: 5,
    },
    youtubeShorts: {
      width: width * 0.75,
      height: height * 0.65,
    },
    tempText: {
      textAlign: "center",
    },
  });
  return (
    <View style={[styles.button, localStyles.articleCard]}>
      <Text style={[styles.headerDefault, { fontSize: 30 }]}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <View style={localStyles.youtubeShorts}>
        <WebView
          source={{
            uri: url,
          }}
          style={{ flex: 1 }}
        />
      </View>
      <Text style={[styles.bodyText, localStyles.articleText]}>{bodyText}</Text>
    </View>
  );
}
