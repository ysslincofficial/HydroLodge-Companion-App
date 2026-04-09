import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import style from "@/src/style";
import GenericTextInput from "@/src/components/input-fields/generic-text-input";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import NavBar from "@/src/components/nav-bar/nav-bar";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import CancelButton from "@/src/components/buttons/cancel-button";
import ButtonDefault from "@/src/components/buttons/button-default";

export default function AddUnit() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    lodgeNameInput: {
      marginTop: insets.top,
      flexDirection: "row",
      justifyContent: "center",
      textAlign: "center",
    },
    bottomButtons: {
      marginTop: height * 0.125,
      flexDirection: "row",
      justifyContent: "space-around",
    },
    icon: {
      marginTop: height * 0.2,
      alignSelf: "center",
    },
  });
  return (
    <SafeAreaView>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text style={[style.headerDefault, { marginTop: insets.top }]}>
          Add A Lodge
        </Text>
        <View style={localStyles.lodgeNameInput}>
          <GenericTextInput
            placeholder="Name Your New Lodge"
            style={{ textAlign: "center" }}
          />
        </View>
        <View style={localStyles.icon}>
          <FontAwesome6 name="leaf" size={200} color="grey" />
        </View>
        <View style={localStyles.bottomButtons}>
          <CancelButton
            onPress={() =>
              router.navigate("/screens/plant-monitoring/user-level/user-units")
            }
          />
          <ButtonDefault
            text="ADD"
            onPress={() =>
              router.navigate("/screens/plant-monitoring/user-level/user-units")
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
