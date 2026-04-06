
import { StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import styles from '../style';

export default function ArticlePreviewCard({ title, bodyText, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button,localStyles.button]}>
        <Text style={styles.headerDefault}>{title}</Text>
        <Text style={[styles.bodyText,localStyles.articleText]}>{bodyText}</Text>
      </View>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    height: 275,
    width: 350,
    alignItems: 'center'
  },
   icon:{
    resizeMode: 'center'
  },
  articleText:{
    backgroundColor: '#F7F5F3',
    borderRadius: 10,
    padding: 15,
    marginTop: 5
  }
});