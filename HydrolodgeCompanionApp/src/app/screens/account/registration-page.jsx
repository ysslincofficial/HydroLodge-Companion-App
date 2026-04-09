import { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import ButtonDefault from "@/src/components/buttons/button-default";
import styles from "../../../style";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { usePathname, useRouter } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import api from "../../../api/client";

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
   * State variable to store password
   */
  const [password, setPassword] = useState("");
  /**
   * State variable to store the confirm password field
   */
  const [confirmPassword, setconfirmPassword] = useState("");
  /**
   * State variable, disables button if waiting on async call
   */
  const [isWaiting, setIsWaiting] = useState(false);
  /**
   * State variable to display errors
   */
  const [error, setError] = useState(null);

  /**
   * Function to evaluate password strength
   */
  const getPasswordStrength = (password) => {
    const conditions = [
      /(?=.{8,15}$)/, //should check for 8 to 15 chars
      /\d/, // has digit
      /[a-z]/, // has lowercase
      /[A-Z]/, // has uppercase
      /[@#$%^&*!.,]/, // has special char
      /^\S+$/, // no whitespace
    ];

    // Filter conditions that the password passes
    const passed = conditions.filter((regex) => regex.test(password));

    // conditions get added when the conditions arent met
    const suggestions = [];

    // Eight to Twelve Chars
    if (!/(?=.{8,15}$)/.test(password))
      suggestions.push("Minimum of Eight Characters");

    // Add suggestion if password lacks a least one number
    if (!/\d/.test(password)) suggestions.push("Add at least one number(0-9)");

    // Add suggestion if password lacks a lowercase letter
    if (!/[a-z]/.test(password))
      suggestions.push("Add a lowercase letter (a-z)");

    // Add suggestion if password lacks an uppercase letter
    if (!/[A-Z]/.test(password))
      suggestions.push("'Add an uppercase letter (A-Z)'");

    // Add suggestion if password lacks a special character
    if (!/[@#$%^&*!.,]/.test(password))
      suggestions.push("Add a special character (@#$%^&*!)");

    // Add suggestion if password contains whitespace
    if (!/^\S+$/.test(password)) suggestions.push("Remove any whitespace");

    // Number of conditions passed
    const strength = passed.length;

    // Return password strength details
    return {
      score: strength,
      suggestions,
      label:
        strength === 6
          ? "Strong"
          : strength >= 4
            ? "Medium"
            : strength > 0
              ? "Weak"
              : "Very Weak",
    };
  };

  // Destructure password strength details
  const { score, label, suggestions } = getPasswordStrength(password);

  /**
   * Function to get color based on passowrd strength label
   */
  const getColor = () => {
    switch (label) {
      case "Strong":
        return "green";
      case "Medium":
        return "orange";
      case "Weak":
        return "red";
      default:
        return "gray"; // Gray for very weak or default
    }
  };

  /**
   * Use axios to make a request to the API to create a new user.
   * If a 200 is returned, the user is returned back to the log in page
   * to log in.
   */
  const Register = async () => {
    console.log("register()");
    setIsWaiting(true);
    api
      .post("/HydroLodge/newUser", {
        FirstName: firstName,
        LastName: lastName,
        EmailAddress: email,
        AccountPassword: password,
      })
      .then(async function (response) {
        // handle 200s
        console.log("register() response");
        console.log(response.data);
        router.dismiss();
      })
      .catch(function (error) {
        // handle error reponses
        console.log("register() error");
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

  //Booleans to for error handling and disable state for Register button
  const invalidFirstName =
    firstName.length < 2 || (!/\d/, /[@#$%^&*!.,]/.test(firstName));

  const invalidLastName =
    lastName.length < 2 || (!/\d/, /[@#$%^&*!.,]/.test(lastName));

  const invalidEmail = email.length > 0 && !/\S+@\S+\.\S+/.test(email);

  const invalidPwd = !(password.length > 0 && suggestions.length == 0);

  const passwordsDoNotMatch = !(
    confirmPassword.length > 0 && password === confirmPassword
  );

  //manages the disabled state of the Register button
  const anyInvalid =
    invalidPwd ||
    invalidEmail ||
    invalidFirstName ||
    invalidLastName ||
    passwordsDoNotMatch;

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
    registerContainer: {
      // flex: 1,
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: "center",
      marginBottom: 50,
      backgroundColor: "#F7F5F3",
    },
    registrationError: {
      marginTop: -insets.bottom * 0.6,
    },
  });

  // Render UI
  return (
    <SafeAreaView style={{ flex: 1 }}>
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

        <Text style={[styles.fieldNames,{marginTop: insets.bottom}]}>First Name:</Text>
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

        <Text style={styles.fieldNames}> Password: </Text>
        <TextInput
          style={styles.input}
          secureTextEntry // Hide input text
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword} // Update password state on change
        />

        <Text style={styles.fieldNames}> Confirm Password:</Text>
        <TextInput
          value={confirmPassword}
          onChangeText={setconfirmPassword}
          placeholder="Confirm Password"
          secureTextEntry
          style={localStyles.input}
        />
        {passwordsDoNotMatch && confirmPassword.length > 0 && (
          <Text style={[styles.errorMessage, localStyles.registrationError]}>
            Confirmation Password Does Not Match Password
          </Text>
        )}

        {/* Strength meter bar */}
        <View
          style={[
            localStyles.strengthMeter,
            { backgroundColor: getColor(), width: `${(score / 5) * 69}%` },
          ]}
        />

        {/* Strength label */}
        {password !== "" && (
          <Text style={[localStyles.label, { color: getColor() }]}>
            {" "}
            Strength: {label}{" "}
          </Text>
        )}

        {/* Suggestions box */}
        {invalidPwd && password.length > 0 && (
          <View style={localStyles.suggestionBox} pointerEvents="none">
            <Text style={localStyles.suggestionTitle}>
              Password Requirements:
            </Text>
            {/* List each suggestion */}
            {suggestions.map((s, index) => (
              <Text key={index} style={localStyles.suggestionText}>
                • {s}
              </Text>
            ))}
          </View>
        )}
      </View>
      <View style={[localStyles.registerContainer]}>
        {/* Register Button only enabled once password criteria met and passwords match */}
        {error && <Text style={styles.errorMessage}>{error}</Text>}
        <ButtonDefault
          text="REGISTER"
          onPress={Register}
          disabled={anyInvalid || isWaiting}
        />
      </View>
    </SafeAreaView>
  );
}
