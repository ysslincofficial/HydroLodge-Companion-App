import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import styles from '../style';



//TODO: do we want 'Tap' for level or should it be a true slider bar? (alot more complex)
//TODO: clean up code so its easier to read/fix instead of straight from chatGPT

export default function LayerSelectionBar({ initialStage = 0, onChange }) {
  const stages = ['Top', 'Middle', 'Bottom'];
  
  const [currentIndex, setCurrentIndex] = useState(
    typeof initialStage === 'number'
      ? initialStage
      : stages.indexOf(initialStage)
  );

  const handlePress = (index) => {
    setCurrentIndex(index);
    onChange && onChange(stages[index]); // optional callback
  };

  return (
    <View style={[styles.button, localStyles.button]}>
      {stages.map((label, index) => (
        <TouchableOpacity
          key={label}
          onPress={() => handlePress(index)}
          style={[
            localStyles.stage,
            index === 0 && localStyles.first,
            index === stages.length - 1 && localStyles.last,
            {
              backgroundColor: index === currentIndex ? "#8DC63F" : "#252525",
            },
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color: index === currentIndex ? "#252525" : "#F7F5F3",
                textAlign: 'center',
              },
            ]}
          >
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    width: 250,
    backgroundColor: '#252525',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stage: {
    paddingVertical: 10,
    width: 80,
    marginTop: -8,
    marginBottom: -8,
    textAlign: 'center',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  first: {
    marginLeft: -18,
  },
  last: {
    marginRight: -18
  },
});