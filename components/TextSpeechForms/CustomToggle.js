import React, { useState } from 'react';
import { View, Switch, StyleSheet } from 'react-native';

import Colors from '../../constants/Colors';

//importing from a specific icon pack
//import { Icon } from 'react-native-vector-icons/Ionicons';

function CustomToggle(props) {
  return (
    <View>
      <Switch
        trackColor={{ false: Colors.templateDarkGreen, true: '#B0903D' }}
        thumbColor={props.isEnabled ? Colors.templateYellow : Colors.templateDarkGreen}
        ios_backgroundColor={Colors.templateDarkGreen}
        onValueChange={props.toggleSwitch}
        value={props.isEnabled}
      />
    </View>
  );
};

export default CustomToggle;