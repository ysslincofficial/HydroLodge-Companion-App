import api from "@/src/api/client";
import ButtonHalfWidthNarrow from "@/src/components/buttons/button-half-width-narrow";
import NavBar from "@/src/components/nav-bar/nav-bar";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets
} from "react-native-safe-area-context";
import styles from "../../../style";
import { getUserAccountID } from "../../../utils/functions";

export default function AccountInformation() {
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const insets = useSafeAreaInsets();
  const router = useRouter();


  const[firstName, setFirstName] = useState('');
  const[lastName, setLastName] = useState('');
  const[email, setEmail] = useState('');



   /**
     * This effect runs once on the first render to retrieve an
     * array of units associated with the userAccountID value
     * that was saved when logging in. Once retrieved, it sets the
     * array to the units state variable for the FlatList to render
     */
    useEffect(() => {
      console.log("Get User Info")
      async function getUserAccountInfo() {
        try {
          const UserAccountID = await getUserAccountID()
          if (UserAccountID !== null) {
            const url = '/HydroLodge/GetUserAccount/' + UserAccountID
            api.get(url
            ).then(async function (response) { // handle 200s
              setFirstName(response.data.FirstName)
              setLastName(response.data.LastName)
              setEmail(response.data.EmailAddress)
              
            }).catch(function (error) { // handle error responses
              console.log("Unable to get User Account Info")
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
      getUserAccountInfo()
    })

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
          <Text style={localStyles.infoFont}>First Name: {"\t"}{firstName}</Text>
          <Text style={localStyles.infoFont}>Last Name: {"\t"}{lastName}</Text>
          <Text style={localStyles.infoFont}>
            Email: {"\t\t\t\t\t\t"}
            {email}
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
