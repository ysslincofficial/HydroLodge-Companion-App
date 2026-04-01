import { ScrollView, Text, View, Image} from "react-native";
import ButtonDefault from '../components/buttons/button-default';
import PasswordTextInput from '../components/input-fields/password-text-input';
import EmailTextInput from "../components/input-fields/email-text-input";
import { useState } from 'react';
import ButtonQuarterWidth from "../components/buttons/button-quarter-width";
import styles from '../style'
import { StyleSheet } from "react-native";



export default function LoginPage() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const logIn = async (e) => {
e.preventDefault();
const dataToSend = [email, password];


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

return (
<ScrollView>
<View
style={{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#F7F5F3'
}}
>

<Text 
style={
    styles.headerDefault
    }>
        HYDROLODGE COMPANION APP
</Text>


{/* <Text style={{textAlign:'center', width:'100%', margin:'100px'}}><h1>LODGE<br/>COMPANION APP</h1></Text> */}
<Image 
style={
    localStyles.logo
    } 
source={require('../../assets/images/yssl-logo.png')}
/>


<Text 
style={{
    textAlign:'left', 
    width:'100%', 
    paddingLeft:'35px'
}}>  
        <b>Email:</b>
</Text>


<EmailTextInput
value={email} 
onChange={(e) => setEmail(e.target.value)} />

<Text
style={{
    textAlign:'left', 
    width:'100%', 
    paddingLeft:'35px'
    }}>
        <b>Password:</b>
</Text>


<PasswordTextInput
value={password} 
onChange={(e) => setPassword(e.target.value)} />


<ButtonDefault 
text="LOG IN" 
onPress={logIn}/>


<div 
style={{
    display: 'flex', 
    justifyContent: 'space-between', 
    width:'95%', 
    paddingTop: '40px'
    }}>
    <Text 
    style={{
        paddingLeft:'15px', 
        paddingTop: '15px', 
        textAlign:'center'
        }}>
            <a href="https://cat-bounce.com/">Forgot Password?</a>
    </Text>


    <ButtonQuarterWidth 
    style={{
        marginRight:'10'
        }}
     
            text="REGISTER"/>


</div>


</View>
</ScrollView>
);}

const localStyles = StyleSheet.create({
    logo:{
        width: 200,
        height: 200
    }
});