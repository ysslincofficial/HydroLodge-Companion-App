
//if {stage = 1, 2,3,4,5 etc then have styling}


import { StyleSheet, Text, View } from 'react-native';
import styles from '../style';

export default function ProgressBar({stage}) {
 
  return (
    <View style={[styles.button, localStyles.button]}>
      {[1, 2, 3, 4, 5].map((step) => (
        <Text
          key={step}
          style={[
            styles.buttonText,
            localStyles.stage,
            step === 1 && localStyles.stage1,
            step === 5 && localStyles.stage5,
            {
              backgroundColor: step <= stage ? "#8DC63F" : "#252525",
              color: step<= stage ? "#252525": "#F7F5F3",
              borderTopRightRadius: step<stage ? 0:10,
              borderBottomRightRadius: step< stage ? 0:10,
            },
          ]}
        >
          {step}
        </Text>
      ))}
    </View>
  );
}


const localStyles = StyleSheet.create({
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    margin: 10,
    width: 300,
    // maxHeight: 45,
    backgroundColor: '#252525',
    // flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stage:{
    paddingTop: 10,
    paddingBottom: 10,
    width: 60,
    marginTop: -8,
    marginBottom: -8
  },
  stage1:{
    color: '#F7F5F3',
    backgroundColor: '#8DC63F',
    marginLeft: -18,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  stage2:{
  
  },
  stage3:{
  
  },
  stage4:{
  
  },
  stage5:{
  
  },
});