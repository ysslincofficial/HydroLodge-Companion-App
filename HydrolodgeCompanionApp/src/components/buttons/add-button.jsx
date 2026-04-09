
import { StyleSheet, TouchableOpacity, Text, View, useWindowDimensions } from 'react-native';
import styles from '../../style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AddButton({onPress }) {
  const insets = useSafeAreaInsets();
    const height = useWindowDimensions().height;
    const width = useWindowDimensions().width;
  const localStyles = StyleSheet.create({
    button: {
      borderStyle: "dashed",
      borderWidth: 5,
      paddingVertical: 1,
      paddingHorizontal: 15,
      backgroundColor: "white",
      width: width*0.93,
      height: height*0.065,
      margin: 5,
    },
    buttonText: {
      color: "#252525",
      fontWeight: "bold",
      fontSize: 30,
      textAlign: "center",
    },
  });

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.button, localStyles.button]}>
        <Text style={localStyles.buttonText}>+</Text>
      </View>
    </TouchableOpacity>
  );
}

