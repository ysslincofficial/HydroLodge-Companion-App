import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  ScrollView,
  SafeAreaContext,
  useWindowDimensions,
  StyleSheet,
  FlatList,
} from "react-native";
import ArticlePreviewCard from "@/src/components/article-preview-card";
import styles from "../../../style";
import NavBar from "@/src/components/nav-bar/nav-bar";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import AddButton from "@/src/components/buttons/add-button";
import ButtonFull from "@/src/components/buttons/button-full-width";

export default function ArticleList() {
  const router = useRouter();

  const bodyText = `Body text of the article goes here. This will be a preview paragraph of the article contents.Body text of the article goes here. This will be a preview paragraph of the article contents.`;
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const { categoryName, categoryID } = useLocalSearchParams();

  const articles = [
    {
      articleID: 1,
      title: "Setting Up Your Hydrolodge",
      bodyText: bodyText,
    },
    {
      articleID: 2,
      title: "Easy Work Day Plant-Based Recipes",
      bodyText: bodyText,
    },
    {
      articleID: 3,
      title: "Growing Tips for Hydroponics",
      bodyText: bodyText,
    },
    {
      articleID: 4,
      title: "The history of Hydroponics",
      bodyText: bodyText,
    },
  ];
  /**
   * Callback for navigation to avoid rendering bug
   * @param {*} id
   */
  const navigateToFullArticle = (id, title) => {
    router.navigate({
      pathname: "/screens/articles/article",
      params: {
        articleID: id,
        articleTitle: title,
        articleCategory: categoryName,
        //these last two are for temporary use with seed data
      },
    }); // pass id for use in effect
  };

  const localStyles = StyleSheet.create({
    previewList: {
      marginTop: insets.bottom,
      marginBottom: insets.top,
      flex: 1,
      justifyContent: "center",
      flexDirection: "column",
      alignItems: "center",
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
          <FlatList
            data={articles}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <ArticlePreviewCard
                title={item.title}
                bodyText={item.bodyText}
                onPress={() => navigateToFullArticle(item.id, item.title)}
                // onPress={router.navigate('/screens/articles/article')}
              />
            )}
            keyExtractor={(item) => item.articleID.toString()}
            ListFooterComponent={
              <Text style={{ fontStyle: "italic" }}>End of search results</Text>
            }
            contentContainerStyle={localStyles.previewList}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
