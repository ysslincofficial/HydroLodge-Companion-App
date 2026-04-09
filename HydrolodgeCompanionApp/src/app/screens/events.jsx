import { useRouter } from "expo-router";
import { View, Text, Button, Image } from "react-native";
import NavBar from "@/src/components/nav-bar/nav-bar";
import style from "../../style";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function Events() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  return (
    <SafeAreaView>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text style={[style.headerDefault, { marginTop: insets.top }]}>
          Events
        </Text>
        <Text style={{ textAlign: "center" }}>
          Here's a preview of the events page
        </Text>
        {/* TODO: replace the image with actual event cards with sample data */}
        <Image
          style={{
            marginLeft: 5,
            borderWidth: 2,
            borderColor: "black",
            padding: 20,
            width: 400,
            height: 600,
            resizeMode: "center",
            marginBottom: 20,
          }}
          source={require("../../../assets/images/events_overview.png")}
        />
      </View>
    </SafeAreaView>
  );
}
