import { ScrollView, Text, View, Image, Alert, StyleSheet } from "react-native";
import PasswordTextInput from "../../../components/input-fields/password-text-input";
import EmailTextInput from "../../../components/input-fields/email-text-input";
import { useState } from "react";
import ButtonQuarterWidth from "../../../components/buttons/button-quarter-width";
import styles from "../../../style";
import { useEffect } from "react";
import ButtonHalfWidth from "../../../components/buttons/button-half-width";
import { Redirect, useRouter } from "expo-router";
import api from "../../../api/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { _USER_ACCOUNT_ID } from "../../../utils/constants";
import { getUserAccountID } from "../../../utils/functions";
import { ActivityIndicator } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function LoginPage() {
  const showSkipButton = false;

  const insets = useSafeAreaInsets();
  /**
   * Router for navigation
   */
  const router = useRouter();
  /**
   * State variable to conditionally render a spinner
   */
  const [loading, setLoading] = useState(true);
  /**
   * State variable to conditionally skip this page if already logged in
   */
  const [loggedIn, setLoggedIn] = useState(false);
  /**
   * State variable to track email input
   */
  const [email, setEmail] = useState("");
  /**
   * State variable to track password input
   */
  const [password, setPassword] = useState("");
  /**
   * State variable to display errors
   */
  const [error, setError] = useState(null);
  /**
   * State variable, disables button if waiting on async call
   */
  const [isWaiting, setIsWaiting] = useState(false);

  /**
   * Hooks for styling purposes
   */
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  /**
   * Uses axios to make a request to the API to validate credentials.
   * If no error is returned, the UserAccountID returned is saved
   * to persistent storage using AsyncStorage.
   */
  const logIn = async () => {
    console.log("logIn()");
    setIsWaiting(true);
    api
      .post("/HydroLodge/Login", {
        EmailAddress: email,
        AccountPassword: password,
      })
      .then(async function (response) {
        // handle 200s
        console.log(response.data);
        AsyncStorage.setItem(
          _USER_ACCOUNT_ID,
          String(response.data.UserAccountID),
        );
        console.log("Saved UserAccountID");
        router.replace("/screens/landing");
      })
      .catch(function (error) {
        // handle error responses
        console.log("logIn() error");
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
  };

  /**
   * Uses checkIfLoggedIn() to update the state based on
   * the results in persistent storage
   */
  useEffect(() => {
    console.log("EFFECT: Checking if logged in.");
    async function checkIfLoggedIn() {
      try {
        const UserAccountID = await getUserAccountID();
        if (UserAccountID !== null) {
          setLoggedIn(true);
        }
      } catch (error) {
        console.log(error);
      } finally {
        console.log("Set loading false");
        setLoading(false);
      }
    }
    checkIfLoggedIn();
  }, []);

  // displays the activity indicator only if the page is still waiting on results from persistent storage
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (loggedIn) {
    return <Redirect href="/screens/landing" />;
  }

  const localStyles = StyleSheet.create({
      logo: {
        width: width * 0.5,
        height: height * 0.25,
        resizeMode: 'center'
      },
  });

  return (
    <SafeAreaView style={{ paddingTop: insets.top }}>
      <View
        style={{
          marginTop: insets.top,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F7F5F3",
        }}
      >
        <Text style={styles.headerDefault}>HYDROLODGE {"\n"}COMPANION APP</Text>
        <Image
          style={localStyles.logo}
          source={require("../../../../assets/images/YSSL-logo-lg.png")}
        />

        <Text style={styles.fieldNames}> Email:</Text>
        <EmailTextInput value={email} onChangeText={setEmail} />

        <Text style={styles.fieldNames}>Password:</Text>
        <PasswordTextInput value={password} onChangeText={setPassword} />
        {error && <Text style={styles.errorMessage}>{error}</Text>}
        <ButtonHalfWidth text="LOG IN" onPress={logIn} disabled={isWaiting} />
        {showSkipButton && (
          <ButtonHalfWidth
            text="SKIP"
            onPress={() => {
              router.replace("/screens/landing");
            }}
          />
        )}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: width * 0.35,
            backgroundColor: "#F7F5F3",
            paddingTop: height * 0.15,
          }}
        >
          <View>
            <Text
              style={{ color: "blue", textDecorationLine: "underline" }}
              onPress={() =>
                Alert.alert(
                  "Forgot password title",
                  "This will bring you to a Password Reset Form",
                )
              }
            >
              Forgot Password?
            </Text>
          </View>
          <ButtonQuarterWidth
            text="REGISTER"
            onPress={() =>
              router.navigate("/screens/account/registration-page")
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
