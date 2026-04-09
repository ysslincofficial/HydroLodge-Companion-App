import { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import ButtonDefault from "@/src/components/buttons/button-default";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { usePathname, useRouter } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import api from "../../../api/client";
import ButtonHalfWidthNarrow from "@/src/components/buttons/button-half-width-narrow";
import styles from "../../../style";

// Code adapted from template at: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/

export default function RegistrationPage() {
  /**
   * Router for navigation
   */
  const router = useRouter();
  /**
   * Gets the current pathname
   */
  const pathname = usePathname();

  /**
   * State variable to store first name
   */
  const [firstName, setFirstName] = useState("");
  /**
   * State variable to store last name
   */
  const [lastName, setLastName] = useState("");
  /**
   * State variable to store email
   */
  const [email, setEmail] = useState("");

  /**
   * State variable, disables button if waiting on async call
   */
  //   const [isWaiting, setIsWaiting] = useState(false);
  /**
   * State variable to display errors
   */
  //   const [error, setError] = useState(null);

  //   TODO: Integrate backend when changing account info
  /**
   * Use axios to make a request to the API to create a new user.
   * If a 200 is returned, the user is returned back to the log in page
   * to log in.
   */
  //   const EditAccountInfo = async () => {
  //     console.log("register()");
  //     setIsWaiting(true);
  //     api
  //       .post("/HydroLodge/newUser", {
  //         FirstName: firstName,
  //         LastName: lastName,
  //         EmailAddress: email,
  //         // AccountPassword: password,
  //       })
  //       .then(async function (response) {
  //         // handle 200s
  //         console.log("register() response");
  //         console.log(response.data);
  //         router.dismiss();
  //       })
  //       .catch(function (error) {
  //         // handle error reponses
  //         console.log("register() error");
  //         if (error.hasOwnProperty("response")) {
  //           console.log(error.response.data);
  //           setError(error.response.data.message);
  //         } else {
  //           // if the connection times out, there won't be a response.
  //           console.log("ERROR: Server cannot be reached");
  //           setError("Server cannot be reached!");
  //         }
  //       })
  //       .finally(function () {
  //         setIsWaiting(false);
  //       });
  //   };

  //Booleans to for error handling and disable state for Register button
  const invalidFirstName =
    firstName.length < 2 || (!/\d/, /[@#$%^&*!.,]/.test(firstName));

  const invalidLastName =
    lastName.length < 2 || (!/\d/, /[@#$%^&*!.,]/.test(lastName));

  const invalidEmail = email.length > 0 && !/\S+@\S+\.\S+/.test(email);

  //manages the disabled state of the Register button
  const anyInvalid =
    email.length === 0 || invalidEmail || invalidFirstName || invalidLastName;

  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    container: {
      // flex: 1,
      marginTop: 20,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#F7F5F3",
    },
    input: {
      borderWidth: 1,
      padding: 12,
      fontSize: 16,
      borderRadius: 8,
      borderColor: "#ddd",
      marginBottom: height * 0.02,
      backgroundColor: "#fff",
      width: width * 0.85,
    },
    strengthMeter: {
      height: 8, // Height of meter bar
      borderRadius: 4, // Rounded corners
      marginBottom: 8, // Space below meter
      marginTop: insets.bottom,
    },
    label: {
      fontSize: 16, // Font size
      marginBottom: 12, // Space below label
      fontWeight: "600", // Semi-bold text
    },
    suggestionBox: {
      backgroundColor: "#fff", // White background
      padding: 12, // Padding inside box
      borderRadius: 8, // Rounded corners
      borderColor: "#eee", // Border color
      borderWidth: 1, // Border thickness
    },
    suggestionTitle: {
      fontWeight: "bold", // Bold text
      marginBottom: 6, // Space below title
      color: "#333", // Dark text color
      textAlign: "center",
    },
    suggestionText: {
      color: "#f83535", // Slightly lighter text color
      fontSize: 14, // Font size
    },
    backButton: {
      width: width * 0.14,
      paddingLeft: 18,
    },
    buttonContainer: {
      //   flex: 1,
      justifyContent: "space-between",
      height: height * 0.25,
      // backgroundColor: 'blue',
      alignItems: "center",
      backgroundColor: "#F7F5F3",
      marginTop: insets.bottom,
    },
    registrationError: {
      marginTop: -insets.bottom * 0.6,
    },
  });

  // Render UI
  return (
    <SafeAreaView>
      <View>
        {pathname !== "/screens/landing" && (
          <FontAwesome6
            name="arrow-left"
            size={40}
            color="black"
            style={localStyles.backButton}
            onPress={router.back}
          />
        )}
      </View>

      <View style={localStyles.container}>
        <Text style={styles.headerDefault}>ACCOUNT REGISTRATION</Text>

        <Text style={styles.fieldNames}>First Name:</Text>
        <TextInput
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First Name"
          style={localStyles.input}
        />
        {invalidFirstName && firstName.length > 0 && (
          <Text style={[styles.errorMessage, localStyles.registrationError]}>
            Invalid First Name
          </Text>
        )}

        <Text style={styles.fieldNames}> Last Name:</Text>
        <TextInput
          value={lastName}
          onChangeText={setLastName}
          placeholder="Last Name"
          style={localStyles.input}
        />
        {invalidLastName && lastName.length > 0 && (
          <Text style={[styles.errorMessage, localStyles.registrationError]}>
            Invalid Last Name
          </Text>
        )}

        <Text style={styles.fieldNames}> Email:</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter email Address"
          inputMode="EmailTextInput"
          style={localStyles.input}
        />
        {invalidEmail && (
          <Text style={[styles.errorMessage, localStyles.registrationError]}>
            Email address invalid
          </Text>
        )}
      </View>
      <View style={[localStyles.buttonContainer]}>
        {/* Register Button only enabled once password criteria met and passwords match
        {error && <Text style={styles.errorMessage}>{error}</Text>} */}
        <ButtonHalfWidthNarrow
          text="SAVE"
          //   disabled={anyInvalid || isWaiting}
          disabled={anyInvalid}
          style={anyInvalid ? { backgroundColor: "grey" } : undefined}
          onPress={()=>router.navigate('/screens/account/account-information')}
      
        />
        <ButtonHalfWidthNarrow text="CHANGE PASSWORD" onPress={()=>router.navigate('/screens/account/edit-password')} />
        <ButtonHalfWidthNarrow
          text="DELETE ACCOUNT"
          style={{ backgroundColor: "red", color: "white" }}
          onPress={()=>router.navigate('/screens/account/delete-account')}
        />
      </View>
    </SafeAreaView>
  );
}
