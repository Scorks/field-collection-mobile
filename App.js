import { StyleSheet, Text, View, Button } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import all pages
import HomeScreen from './pages/HomeScreen';
import ShippingInstructions from './pages/ShippingInstructions';
import ReportIssueScreen from './pages/ReportIssueScreen'
import BarcodeScannerScreen from './pages/BarcodeScannerScreen';

const Stack = createNativeStackNavigator(); // provides a way for app to transition between screens where each new screen is placed on top of a stack

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BarcodeScanner" component={BarcodeScannerScreen} />
        <Stack.Screen name="ShippingInstructions" component={ShippingInstructions} />
        <Stack.Screen name="ReportIssue" component={ReportIssueScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  home: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
