import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  ScrollView,
  SafeAreaContext,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import ArticleFullCard from "@/src/components/article-full-card";
import styles from "../../../style";
import NavBar from "@/src/components/nav-bar/nav-bar";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";

export default function Article() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const bodyText = `Body text of the article goes here. This will be a paragraph of the article contents. Body text of the article goes here. This will be a paragraph of the article contents. Body text of the article goes here. This will be a paragraph of the article contents. Body text of the article goes here. This will be a paragraph of the article contents.`;
  const { articleID, articleTitle, articleCategory } = useLocalSearchParams();
  const localStyles = StyleSheet.create({
    articleFull: {
      marginBottom: insets.bottom,
      flex: 1,
      justifyContent: "center",
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: insets.top,
    },
  });
  return (
    <SafeAreaView>
      <NavBar />
      <ScrollView style={{ marginTop: insets.top }}>
        <View style={localStyles.articleFull}>
          <ArticleFullCard
            title={articleTitle}
            subtitle={articleCategory}
            bodyText={bodyText}
            url={"https://www.youtube.com/shorts/8BPVcSQuNjE"}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
