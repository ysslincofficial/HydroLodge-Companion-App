import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import NavBar from "@/src/components/nav-bar/nav-bar";
import styles from "../../../style";
import ButtonDefault from "@/src/components/buttons/button-default";
import ButtonHalfWidthNarrow from "@/src/components/buttons/button-half-width-narrow";

export default function AccountInformation() {
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const firstName = "Bob";
  const lastName = "Smith";
  const privateEmail = "b********@example.com";

  const localStyles = StyleSheet.create({
    container: {
      backgroundColor: "#dadada",
      width: width * 0.9,
      alignSelf: "center",
      borderRadius: 10,
      padding: 10,
      height: height*0.225,
      marginTop: insets.bottom
    },
    infoFont: {
      fontWeight: "bold",
      fontSize: 18,
      marginBottom: insets.bottom*.33
    },
    editAccountInfoButton:{
        // marginTop: insets.bottom,
        alignSelf: 'center'

    }
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text
          style={[
            styles.headerDefault,
            { textAlign: "center", marginTop: insets.top },
          ]}
        >
          Account Information
        </Text>
        <View style={localStyles.container}>
          <Text style={localStyles.infoFont}>First Name:{"\t"}{firstName}</Text>
          <Text style={localStyles.infoFont}>Last Name: {"\t"}{lastName}</Text>
          <Text style={localStyles.infoFont}>
            Email: {"\t\t\t\t\t\t"}
            {privateEmail}
          </Text>
          <View style={{marginTop: insets.bottom}}>
          <ButtonHalfWidthNarrow
            text="EDIT ACCOUNT INFO"
            onPress={() => router.navigate("/screens/account/edit-account")}
            style={localStyles.editAccountInfoButton}
          />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
