import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, Dimensions } from 'react-native';
import { DEVICE_WIDTH } from '../constants/Screen';
import { BarCodeScanner } from 'expo-barcode-scanner';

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
      <View style={styles.home}>
        <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
        />
        {scanned && <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} />}
      </View>
    );
  }

  const styles = StyleSheet.create({
    home: {
      flex: 1,
      backgroundColor: '#071e22',
      alignItems: 'center',
      justifyContent: 'center',
      width: screenWidth,
    },
    text: {
        flex:1,
        fontSize: 50,
        color: 'white',
        fontWeight: 'bold',
        padding: 30

    },
    container: {
        flex: 2,
        flexDirection: 'row',
        backgroundColor: '#071e22',
        alignItems: 'center',
        justifyContent: 'center',
        width: "100%",
    },
    issuesButton: {
        flex:1,
        alignItems: 'center',
        backgroundColor: '#679289',
        padding: 10,
        marginLeft: 10,
        marginRight: 10,
        elevation: 20,
        borderRadius: 20,
    },
    shippingButton: {
        flex:1,
        alignItems: 'center',
        backgroundColor: '#f4c095',
        padding: 10,
        marginLeft: 10,
        marginRight: 10,
        elevation: 20,
        borderRadius: 20,
    },
    scanningButton: {
        alignItems: 'center',
        backgroundColor: '#ee2e31',
        padding: 30,
        marginLeft: 10,
        marginRight: 10,
        elevation: 20,
        borderRadius: 20,
    },
  });

  export default BarcodeScannerScreen;