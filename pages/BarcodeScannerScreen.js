import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, Dimensions, SafeAreaView } from 'react-native';
import { DEVICE_WIDTH } from '../constants/Screen';
import { BarCodeScanner } from 'expo-barcode-scanner';

import NextButton from '../components/NextButton';

const screenWidth = Dimensions.get('window').width;

function BarcodeScannerScreen({ navigation }) { // navigation prop is passed in to every screen component

  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

    useEffect(() => {
      (async () => {
        const { status } = await BarCodeScanner.requestPermissionsAsync();
        setHasPermission(status === 'granted');
      })();
    }, []);

    const handleBarCodeScanned = ({ type, data }) => {
      setScanned(true);
      alert(`Bar code with type ${type} and data ${data} has been scanned!`);
    };
  
    if (hasPermission === null) {
      return <Text>Requesting for camera permission</Text>;
    }
    if (hasPermission === false) {
      return <Text>No access to camera</Text>;
    }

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
        <NextButton buttonName='Retake!' title={'Tap to Scan Again!'}
        onPress={() => setScanned(false)} />
      )}

      {scanned && (
      <NextButton buttonName='Use!' nextArrow='True'
        onPress={() => navigation.navigate('ReportIssue')}/>
      )}

      </SafeAreaView>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'white',
    },
    instructionalTextContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      padding: 20,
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