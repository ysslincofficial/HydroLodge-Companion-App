// Code based on template from: https://www.geeksforgeeks.org/react-native/create-a-password-validator-using-react-native/ 
// Import useState hook from React
import { useState } from 'react';
// Import core UI components and utilities from react-native
import {  View, Text, TextInput, StyleSheet, ScrollView} from 'react-native';
import ButtonDefault from '@/src/components/buttons/button-default';
import PasswordTextInput from '@/src/components/input-fields/password-text-input';
import EmailTextInput from '@/src/components/input-fields/email-text-input';
import ButtonQuarterWidth from '@/src/components/buttons/button-quarter-width';
import ConfirmPasswordTextInput from '@/src/components/input-fields/confirm-password-text-input';
import GenericTextInput from '@/src/components/input-fields/generic-text-input';
import styles from '../../../style'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { usePathname, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

// Function to evaluate password strength
const getPasswordStrength = (password) => {
  // Array of regex conditions to check password criteria
  const conditions = [
    /\d/, // has digit
    /[a-z]/, // has lowercase
    /[A-Z]/, // has uppercase
    /[@#$%^&*!.,]/, // has special char
    /^\S+$/, // no whitespace
  ];

  // Filter conditions that the password passes
  const passed = conditions.filter((regex) => regex.test(password));
  // Array to store suggestions for improving password
  const suggestions = [];

  // Add suggestion if password lacks a digit
  if (!/\d/.test(password)) suggestions.push('Add at least one digit (0-9)');
  // Add suggestion if password lacks a lowercase letter
  if (!/[a-z]/.test(password)) suggestions.push('Add a lowercase letter (a-z)');
  // Add suggestion if password lacks an uppercase letter
  if (!/[A-Z]/.test(password)) suggestions.push('Add an uppercase letter (A-Z)');
  // Add suggestion if password lacks a special character
  if (!/[@#$%^&*!.,]/.test(password)) suggestions.push('Add a special character (@#$%^&*!)');
  // Add suggestion if password contains whitespace
  if (!/^\S+$/.test(password)) suggestions.push('Remove any whitespace');

  // Number of conditions passed
  const strength = passed.length;

  // Return password strength details
  return {
    score: strength, // Number of criteria met
    suggestions, // Suggestions for improvement
    label: // Strength label based on number of criteria met
      strength === 5
        ? 'Strong'
        : strength >= 3
        ? 'Medium'
        : strength > 0
        ? 'Weak'
        : 'Very Weak',
  };
};

// Main App component
export default function RegistrationPage() {
      const router = useRouter()
    const pathname = usePathname();

  // State to store password input
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState('');
  const [confirmPassword, setconfirmPassword] = useState('');
  // Destructure password strength details
  const { score, label, suggestions } = getPasswordStrength(password);

const Register = async (e) => {
  e.preventDefault();
  const dataToSend = [firstName, lastName, email, password];


  try {
  const response = await fetch('API ENDPOINT HERE', {
  method: 'POST',
  headers: {
  'Content-Type': 'application/json',
  },
  body: JSON.stringify({ myDataArray: dataToSend }),
  });
  const result = await response.json();
  console.log("Success:", result);
  } catch (error) {
  console.error("couldn't send data:", error);
  }
};

  // Function to get color based on strength label
  const getColor = () => {
    switch (label) {
      case 'Strong':
        return 'green'; // Green for strong password
      case 'Medium':
        return 'orange'; // Orange for medium password
      case 'Weak':
        return 'red'; // Red for weak password
      default:
        return 'gray'; // Gray for very weak or default
    }
  };

  // Render UI
  return (
    <SafeAreaView>
        <View>
                {pathname !== '/screens/landing' && (
                    <FontAwesome6 name="arrow-left" size={40} color="black" style={registrationStyles.backButton} onPress={router.back}/>)
                }
          </View>
    <View style={registrationStyles.container}>
   
      <Text style={styles.headerDefault}>ACCOUNT REGISTRATION</Text>

      <Text style={styles.fieldNames}>First Name:</Text>
      <GenericTextInput value={firstName} onChangeText={setFirstName} placeholder= "First Name"/>

      <Text style={styles.fieldNames}> Last Name:</Text>  
      <GenericTextInput value={lastName} onChangeText={setLastName} placeholder= "Last Name"/>

      <Text style={styles.fieldNames}> Email:</Text>
      <EmailTextInput value={email} onChangeText={setEmail}/>

      <Text style={styles.fieldNames}> Password: </Text>
      <TextInput style={styles.input} 
        secureTextEntry // Hide input text
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword} // Update password state on change
      />

      <Text 
      style={styles.fieldNames}> Confirm Password:</Text>
      <ConfirmPasswordTextInput value={confirmPassword} onChangeText={setconfirmPassword} />

      {/* Strength meter bar */}
      <View style={[registrationStyles.strengthMeter,{
            backgroundColor: getColor(), // Color based on strength
            width: `${(score / 5) * 100}%`, // Width proportional to score
          },
        ]}
      />

      {/* Strength label */}
      <Text style={[registrationStyles.label, { color: getColor() }]}>
        Strength: {label}
      </Text>

      {/* Suggestions box, shown if there are suggestions */}
      {suggestions.length > 0 && (
        <View style={registrationStyles.suggestionBox}>
          <Text style={registrationStyles.suggestionTitle}>
            Suggestions to improve password:
          </Text>
          {/* List each suggestion */}
          {suggestions.map((s, index) => (
            <Text key={index} style={registrationStyles.suggestionText}>
              • {s}
            </Text>
          ))}
        </View>
      )}

      <ButtonDefault text="REGISTER" onPress={() => router.navigate('/screens/account/login-page')}/>

    </View>
    </SafeAreaView>
  );
}

// Styles for the components
const registrationStyles = StyleSheet.create({
 
  container: {
    // flex: 1,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#F7F5F3'
  },
  input: {
    borderWidth: 1, 
        padding: 12, 
        fontSize: 16, 
        borderRadius: 8,
        borderColor: '#ddd',
        marginBottom: 16, 
        backgroundColor: '#fff',
        width: 350
  },
  strengthMeter: {
    height: 8, // Height of meter bar
    borderRadius: 4, // Rounded corners
    marginBottom: 8, // Space below meter
  },
  label: {
    fontSize: 16, // Font size
    marginBottom: 12, // Space below label
    fontWeight: '600', // Semi-bold text
  },
  suggestionBox: {
    backgroundColor: '#fff', // White background
    padding: 12, // Padding inside box
    borderRadius: 8, // Rounded corners
    borderColor: '#eee', // Border color
    borderWidth: 1, // Border thickness
  },
  suggestionTitle: {
    fontWeight: 'bold', // Bold text
    marginBottom: 6, // Space below title
    color: '#333', // Dark text color
  },
  suggestionText: {
    color: '#555', // Slightly lighter text color
    fontSize: 14, // Font size
  },
      backButton:{
        width: 50,
        paddingLeft: 18
    }
});