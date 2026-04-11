import NavBar from "@/src/components/nav-bar/nav-bar";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  Button,
  StyleSheet,
  useWindowDimensions,
  FlatList
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import style from "@/src/style";
import ButtonFull from "@/src/components/buttons/button-full-width";
import AddButton from "@/src/components/buttons/add-button";
import { useEffect, useState } from "react";
import api from "@/src/api/client";
import { _USER_ACCOUNT_ID } from "../../../../utils/constants";
import { getUserAccountID } from "../../../../utils/functions";
import { useIsFocused } from "@react-navigation/native";

export default function UserUnits() {
  /**
   * Used to route between screens
   */
  const router = useRouter()
  /**
   * Used for styling
   */
  const insets = useSafeAreaInsets()
  const height = useWindowDimensions().height
  const width = useWindowDimensions().width
  const localStyles = StyleSheet.create({
    lodgeListContainer: {
      minHeight: height * 0.6,
      backgroundColor: "#dadada",
      marginBottom: insets.bottom,
      padding: 10,
      borderRadius: 10,
      marginTop: insets.top,
      alignItems: "center",
    },
  });

  /**
   * State variable to track the list of units the user has
   */
  const [units, setUnits] = useState([])

  const isFocused = useIsFocused()
  /**
   * This effect runs once on the first render to retrieve an
   * array of units associated with the userAccountID value
   * that was saved when logging in. Once retrieved, it sets the
   * array to the units state variable for the FlatList to render
   */
  useEffect(() => {
    if(!isFocused) return 
  
    console.log("EFFECT: Get user units")
    async function getUserUnits() {
      try {
        const UserAccountID = await getUserAccountID()
        if (UserAccountID !== null) {
          const url = '/HydroLodge/GetUserUnits/' + UserAccountID
          api.get(url
          ).then(async function (response) { // handle 200s
            setUnits(response.data)
          }).catch(function (error) { // handle error responses
            console.log("EFFECT: Get user units error")
            if (error.hasOwnProperty("response")) {
              console.log(error.response.data)
            } else {
              console.log("ERROR: Server cannot be reached")
            }
          })
        } else {
          console.log("ERROR: Can't find user account ID")
        }
      } catch (error) {
        console.log(error)
      }
    }
    getUserUnits()
  }, [isFocused])
  
  /**
   * Callback for navigation. Includes the selected unit ID, can be accessed in 
   * target screen using localSearchParams().
   * @param {Number} id UnitID of the selected unit
   */
  const navigateToUnitView = (id) => {
    router.navigate({
      pathname: "/screens/plant-monitoring/user-level/unit-level/unit-plants-sensor-data",
      params: {
        UnitID: id
      }
    })
  }

  return (
    <SafeAreaView>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text
          style={[
            style.headerDefault,
            { textAlign: "center", marginTop: insets.top },
          ]}
        >
          User Lodges
        </Text>
        <View style={localStyles.lodgeListContainer}>
          <FlatList 
            data={units}
            renderItem={({item}) => (
              <ButtonFull 
                text={item.UnitName} 
                onPress={() => {navigateToUnitView(item.UnitID)}} 
              />
            )}
            keyExtractor={(item) => item.UnitID}
            ListFooterComponent={
              <AddButton 
                onPress={() => {
                  router.navigate('/screens/plant-monitoring/user-level/add-unit')
                }}
              />
            }
            style={localStyles.lodgeList}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}
