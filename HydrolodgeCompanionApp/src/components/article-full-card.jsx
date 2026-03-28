
import { StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import styles from '../style';

export default function ArticleFullCard({ title,subtitle, bodyText}) {
  return (
      <View style={[styles.button,localStyles.button]}>
        <Text style={styles.headerDefault}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={localStyles.youtubeShorts}>
            <Text style={localStyles.tempText}>Youtube Shorts Preview</Text>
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
    backgroundColor: '#EDEEEC'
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
    width: 300,
    height: 533
  },
  tempText:{
      textAlign: 'center',
  }
});