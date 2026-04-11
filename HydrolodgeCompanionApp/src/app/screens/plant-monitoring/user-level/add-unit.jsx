import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  useWindowDimensions,
  StyleSheet,
  TextInput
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
import { _USER_ACCOUNT_ID } from "../../../../utils/constants";
import { getUserAccountID } from "../../../../utils/functions";
import { useState } from "react";
import { useEffect } from "react";
import api from "@/src/api/client";
import styles from '../../../../style';

export default function AddUnit() {
  const router = useRouter();

  /**
   * State variable to track the list of units the user has
   */
  const [newUnitName, setNewUnitName] = useState('');
    const [isWaiting, setIsWaiting] = useState(false);
      const [error, setError] = useState(null);

    const AddNewUnit = async () => {
      console.log("AddNewUnit()");
      const UserAccountID = await getUserAccountID();
      if (UserAccountID!==null){
        console.log(UserAccountID)
        console.log(newUnitName)
        const intID = parseInt(UserAccountID);
      setIsWaiting(true);
      const url = '/HydroLodge/newUnit/'
      api.post(url, {
          UserAccountID: intID, //do i need a try/catch?
          UnitName: newUnitName,
        })
        .then(async function (response) {
          // handle 200s
          console.log("AddNewUnit() response");
          console.log(response.data);
          router.dismiss();
          router.navigate({
            pathname:
              "/screens/plant-monitoring/user-level/user-units",
          });
        })
        .catch(function (error) {
          // handle error reponses
          console.log("AddNewUnit() error");
          if (error.hasOwnProperty("response")) {
            console.log(error.response.data);
            setError(error.response.data.message);
          } else {
            // if the connection times out, there won't be a response.
            console.log("ERROR: Server cannot be reached");
            setError("Server cannot be reached!");
          }
        })
        .finally(function () {
          setIsWaiting(false);
        });
      }
    };
  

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
          <TextInput
            placeholder="Name Your New Lodge"
            style={[styles.input,{ textAlign: "center" }]}
            value={newUnitName}
            onChangeText={setNewUnitName}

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
            onPress={() =>{AddNewUnit()}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
