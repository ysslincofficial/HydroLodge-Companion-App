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
import ArticlePreviewCard from "@/src/components/article-preview-card";
import styles from "../../../style";
import NavBar from "@/src/components/nav-bar/nav-bar";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";

export default function ArticleList() {
  const router = useRouter();
  const { categoryName, categoryID } = useLocalSearchParams();
  const bodyText = `Body text of the article goes here. This will be a preview paragraph of the article contents.Body text of the article goes here. This will be a preview paragraph of the article contents.`;
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    previewList: {
      marginTop: insets.bottom,
      marginBottom: insets.top,
      flex: 1,
      justifyContent: "center",
      flexDirection: "row",
      flexWrap: "wrap",
      gap: height * 0.01,
    },
  });

  //TODO: have article preview card be a flat list
  return (
    <SafeAreaView style={{ height: height }}>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text style={[styles.headerDefault, { marginTop: insets.top }]}>
          List of Articles For
        </Text>
        <Text style={[styles.subtitle]}>{categoryName}</Text>
        <ScrollView>
          <View style={localStyles.previewList}>
            <ArticlePreviewCard
              title="Setting Up Your Hydrolodge"
              bodyText={bodyText}
              onPress={() => router.navigate("/screens/articles/article")}
            />
            <ArticlePreviewCard
              title="Easy Work Day Plant-Based Recipes"
              bodyText={bodyText}
            />
            <ArticlePreviewCard
              title="Growing Tips for Hydroponics"
              bodyText={bodyText}
            />
            <ArticlePreviewCard
              title="The History of Hydroponics"
              bodyText={bodyText}
            />
            <Text style={{ fontStyle: "italic" }}>End of search results</Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
