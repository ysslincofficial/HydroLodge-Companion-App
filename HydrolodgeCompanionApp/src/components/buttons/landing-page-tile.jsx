
import { StyleSheet, TouchableOpacity, Text, View,Image } from 'react-native';

export default function LandingPageTile({ text, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.button}>
        <Image style={styles.icon}   source={require('../../../assets/images/react-logo.png')}/>
        <Text style={styles.buttonText}>Home Page Tile</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    borderColor: '#252525',
    borderWidth: 3,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#8DC63F',
    shadowColor: 'black',
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 15,
    shadowOpacity: 1,
    elevation: 4,
    width: 150,
    alignItems: 'center'
  },
  buttonText: {
    color: '#252525',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  icon:{
    resizeMode: 'center'
  }
});