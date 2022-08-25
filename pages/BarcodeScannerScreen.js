import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions, SafeAreaView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { BarCodeScanner } from 'expo-barcode-scanner';

import NextButton from '../components/NextButton';
import * as surveyActions from '../store/actions/survey';
import Colors from '../constants/Colors';

const screenWidth = Dimensions.get('window').width;

function BarcodeScannerScreen({ navigation }) { // navigation prop is passed in to every screen component

  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState(null); // for getting the scanned data as a state (redux)
  const dispatch = useDispatch(); // for dipatching actions to the store (redux)

    useEffect(() => {
      (async () => {
        const { status } = await BarCodeScanner.requestPermissionsAsync();
        setHasPermission(status === 'granted');
      })();
    }, []);

    const handleBarCodeScanned = ({ type, data }) => {
      setScanned(true);
      setScannedData(data);
      console.log('barcode: ', data)
      global.barcode = data;
      //alert('Success! Barcode with type ${type} and data ${data} has been scanned!');
    };
  
    if (hasPermission === null) {
      return <Text>Requesting for camera permission...</Text>;
    }
    if (hasPermission === false) {
      return <Text>No access to camera...</Text>;
    }

    //navigation to next screen
    const handleNavigation = () => {
      if (scanned) {
        //need to access the method from the action file
        dispatch(surveyActions.addInformation({ barcode: scannedData }));
        return navigation.navigate('Input');
      } else {
        return undefined;
      }
    };

    return (
      <SafeAreaView style={styles.container}>
        <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
        />

        <View style={styles.instructionalTextContainer}>
          <Text style={styles.instructionText}>Please scan the barcode below...</Text>
        </View>

        <View style={styles.barcodeFrame}></View>
        {scanned && (
        // query database here to check if scanned data is empty
        <NextButton buttonName='Retake!'
        onPress={() => setScanned(false)} isDisabled={!scanned}
        />
      )}

      {scanned && (
      <NextButton buttonName='Use this Barcode!' nextArrow='True'
                  onPress={handleNavigation} isDisabled={!scanned}
        //onPress={() => navigation.navigate('ReportIssue')}
        />
      )}

      </SafeAreaView>
    );
  };

  export const screenOptions = {
    headerTitle: '',
    headerTransparent: true,
    headerTintColor: Colors.templateLightGreen,
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'white',
    },
    instructionalTextContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      padding: 60,
      marginBottom: '20%',
    },
    instructionText: {
      fontSize: 20,
      fontWeight: '300',
      color: 'white',
    },
    barcodeFrame: {
      flex: 3,
      borderColor: 'white',
      borderWidth: 3,
      marginBottom: '40%',
      marginHorizontal: '8%',
      maxHeight: '15%',
    },
  });

  export default BarcodeScannerScreen;