import { useRouter } from "expo-router";
import { View, Text, Button } from "react-native";
import LandingPageTile from "@/src/components/buttons/landing-page-tile";
import NavBar from "@/src/components/nav-bar/nav-bar";
import style from "../../style.js";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Landing() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  return (
    <SafeAreaView>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text style={[style.headerDefault, { marginTop: insets.top }]}>
          Your Sweet Spot Life: {"\n"}Hydrolodge App
        </Text>
        <View
          style={{
            paddingTop: height * 0.15,
            flex: 1,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: width * 0.05,
          }}
        >
          <LandingPageTile
            text="Plant Monitoring"
            iconName={"leaf"}
            onPress={() =>
              router.navigate("/screens/plant-monitoring/user-level/user-units")
            }
          />
          <LandingPageTile
            text="Articles"
            iconName={"book-open"}
            onPress={() => router.navigate("/screens/articles/articles-home")}
          />
          <LandingPageTile
            text="Kids Corner"
            iconName={"child-reaching"}
            onPress={() => router.navigate("/screens/kids-corner")}
          />
          <LandingPageTile
            text="Events"
            iconName={"calendar-days"}
            onPress={() => router.navigate("/screens/events")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
