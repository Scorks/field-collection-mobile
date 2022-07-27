import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';

import Colors from '../constants/Colors';

function NextButton({ buttonName = 'Next', nextArrow = false, ...props }) {

    const [buttonDisabled, setButtonDisabled] = useState(true);
  
    useEffect(() => {
      setButtonDisabled(props.isDisabled);
    }, [props.isDisabled]);
  
    return (
      <View>
        <TouchableOpacity
          style={
            buttonDisabled
              ? { ...styles.buttonDisabled, ...props.disabledStyle }
              : { ...styles.buttonEnabled, ...props.enabledStyle }
          }
          onPress={props.onPress}
        >
          <View style={styles.rowContainer}>
            <Text
              style={
                buttonDisabled
                  ? { ...styles.textDisabled, ...props.textDisabled }
                  : styles.textEnabled
              }
            >
              {buttonName}
            </Text>
            {nextArrow && (
              <Image
                source={require('../assets/rightArrow.png')}
                style={{ width: 30, height: 30, marginLeft: 10 }}
              />
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    buttonEnabled: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 60,
      marginHorizontal: 40,
      marginVertical: 20,
      borderRadius: 10,
      backgroundColor: Colors.templateLightGreen,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    buttonDisabled: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 60,
      marginHorizontal: 40,
      marginVertical: 20,
      borderRadius: 10,
      borderWidth: 3,
      borderColor: Colors.templateYellow,
      backgroundColor: Colors.backgroundColor,
      shadowColor: Colors.templateYellow,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    textDisabled: {
      fontWeight: '400',
      fontSize: 20,
      color: 'white',
    },
    textEnabled: {
      fontWeight: '400',
      fontSize: 20,
      color: 'white',
    },
    rowContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'center',
    },
  });
  
  export default NextButton;