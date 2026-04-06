import React from 'react';
import { StyleSheet, Text } from 'react-native';
import styles from '../style';

export default function StopLightBox({ text, ranking }) {
    let customBorder = 'black';

    if (ranking == 1) customBorder = 'green';
    else if (ranking == 2) customBorder = '#FFBF00';
    else if (ranking == 3) customBorder = 'red';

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

const localStyles = StyleSheet.create({
    box: {
        borderRadius: 10,
        backgroundColor: '#F7F5F3',
        width: 100,
        padding: 10,
        borderWidth: 4
    }
});