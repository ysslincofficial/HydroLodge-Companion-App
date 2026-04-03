
import { StyleSheet, TouchableOpacity, Text, View,Image } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import styles from '../../style';

export default function LandingPageTile({ text, iconName, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button,localStyles.button]}>
          <FontAwesome6 name={iconName} size={85} color="black" style={localStyles.icon}/>
           
        {/* <Image style={localStyles.icon}   source={require('../../../assets/images/react-logo.png')}/> */}
        <Text style={styles.buttonText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 150,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center'
  },
   icon:{
    resizeMode: 'center'
  }
});