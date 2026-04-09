import React from 'react';
import { StyleSheet, Text } from 'react-native';
import styles from '../style';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWindowDimensions } from 'react-native';
export default function StopLightBox({ text, ranking }) {
    let customBorder = 'black';

    if (ranking == 1) customBorder = 'green';
    else if (ranking == 2) customBorder = '#FFBF00';
    else if (ranking == 3) customBorder = 'red';

     const insets = useSafeAreaInsets();
     const height = useWindowDimensions().height;
     const width = useWindowDimensions().width;
    const localStyles = StyleSheet.create({
      box: {
        borderRadius: 10,
        backgroundColor: "#F7F5F3",
        minWidth: width*0.3,
        padding: 10,
        borderWidth: 4,
      },
    });

     
    return (
        <Text
            style={[
                styles.headerDefault,
                localStyles.box,
                { borderColor: customBorder }
            ]}
        >
            {text}
        </Text>
    );
}

