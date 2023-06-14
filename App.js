import { StyleSheet, Text, View, Button } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStore, combineReducers, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';

import { AppRegistry } from 'react-native';

// import all pages
import RegistrationScreen from './pages/RegistrationScreen';
import LoginScreen from './pages/LoginScreen';
import HomeScreen from './pages/HomeScreen';
import ShippingInstructions from './pages/ShippingInstructions';
import ReportIssueScreen from './pages/ReportIssueScreen'
import BarcodeScannerScreen from './pages/BarcodeScannerScreen';
import InputScreen from './pages/InputScreen';
import CameraScreen from './pages/CameraScreen';
import DashboardScreen from './pages/DashboardScreen';
import OptionsScreen from './pages/OptionsScreen';
import ForgotPasswordScreen from './pages/ForgotPasswordScreen';

// redux imports
import surveyReducer from './store/reducers/survey';
import multipleChoiceReducer from './store/reducers/multipleChoice';
import GeoLocationScreen from './pages/GeoLocationScreen';
import SummaryScreen from './pages/SummaryScreen';

const rootReducer = combineReducers({
  survey: surveyReducer,
  mc: multipleChoiceReducer,
});

const Stack = createNativeStackNavigator(); // provides a way for app to transition between screens where each new screen is placed on top of a stack

const store = createStore(rootReducer); //remove the composeWithDevTools on deployment

export default function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Registration">
        <Stack.Screen name="Registration" component={RegistrationScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ gestureEnabled: false, headerShown: true, headerLeft: () => <></>, }} />
        <Stack.Screen name="Options" component={OptionsScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BarcodeScanner" component={BarcodeScannerScreen} options={{gesutreEnabled: false, headerShown: true,  headerLeft: () => <></>, }}/>
        <Stack.Screen name="Input" component={InputScreen} options={{gesutreEnabled: false, headerShown: true,  headerLeft: () => <></>, }}/>
        <Stack.Screen name="Camera" component={CameraScreen} options={{gesutreEnabled: false, headerShown: true,  headerLeft: () => <></>, }}/>
        <Stack.Screen name="GeoMap" component={GeoLocationScreen} options={{gesutreEnabled: false, headerShown: true,  headerLeft: () => <></>, }}/>
        <Stack.Screen name="Summary" component={SummaryScreen} options={{gesutreEnabled: false, headerShown: true,  headerLeft: () => <></>, }}/>
        <Stack.Screen name="ShippingInstructions" component={ShippingInstructions} />
        <Stack.Screen name="ReportIssue" component={ReportIssueScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </Provider>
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