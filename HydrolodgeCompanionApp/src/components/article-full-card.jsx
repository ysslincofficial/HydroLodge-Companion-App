
import { StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import styles from '../style';
import { Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';

const width = Dimensions.get('window').width * 0.9 * 0.9;
const height = width * (16 / 9) * 0.9;

//TODO: figure out how to stop autoplay and looping. having issues in emulator
export default function ArticleFullCard({ title,subtitle, bodyText}) {
  return (
      <View style={[styles.button,localStyles.button]}>
        <Text style={[styles.headerDefault,{fontSize: 30}]}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={localStyles.youtubeShorts}>
       <WebView
    source={{
      uri: 'https://www.youtube.com/shorts/L9qyKCAWQj0',
    }}
    style={{ flex: 1 }}
  />
        </View>
        <Text style={[styles.bodyText,localStyles.articleText]}>{bodyText}</Text>
      </View>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 350,
    alignItems: 'center',
    marginTop: 15,
    // backgroundColor: '#EDEEEC'
    backgroundColor: '#dadada',
  },
   icon:{
    resizeMode: 'center'
  },
  articleText:{
    backgroundColor: '#F7F5F3',
    borderRadius: 10,
    padding: 15,
    marginTop: 5
  },
  youtubeShorts:{

    backgroundColor: '#FF0000',
    width: width,
    height: height
  },
  tempText:{
      textAlign: 'center',
  }
});