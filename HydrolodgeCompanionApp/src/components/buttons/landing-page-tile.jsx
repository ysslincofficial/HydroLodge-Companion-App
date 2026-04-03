
import { StyleSheet, TouchableOpacity, Text, View,Image } from 'react-native';
import styles from '../../style';

export default function LandingPageTile({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button,localStyles.button]}>
        <Image style={localStyles.icon}   source={require('../../../assets/images/react-logo.png')}/>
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
    alignItems: 'center'
  },
   icon:{
    resizeMode: 'center'
  }
});