import { StyleSheet, Text, View, TouchableOpacity, Image, Dimensions } from 'react-native';
//import { GermaniaOne_400Regular } from '@expo-google-fonts/germania-one'
//import { useFonts} from 'expo-font'
import { DEVICE_WIDTH } from '../constants/Screen';

const screenWidth = Dimensions.get('window').width;

function HomeScreen({ navigation }) { // navigation prop is passed in to every screen component
  /*
  let[fontsLoaded, error] = useFonts({GermaniaOne_400Regular});

  if (!fontsLoaded) {
    return <AppLoading />
  }
  */

  const startScan = () => {
    // resetting global values for new DB entry
    global.barcode = ''
    global.crop = ''
    global.cultivar = ''
    global.controlMethods = ''
    global.hotspotDescription = ''
    global.otherNotes = ''
    global.imageURLs = ''
    global.recordedURI_cultivar = ''

    navigation.navigate('BarcodeScanner')
  }

    return (
      <View style={styles.home}>
        <Text style={styles.text}>Welcome!</Text>
        <Image
              style={{ width: DEVICE_WIDTH / 2, height: DEVICE_WIDTH / 2, resizeMode:'contain'}}
              source={require('../assets/bugs/homeBug.png')}
            />
            <View>
            <TouchableOpacity
                style={styles.scanningButton}
                onPress={startScan}>
                <Text style={{color: 'white', fontWeight: 'bold'}}> Scan Sample </Text>
                </TouchableOpacity>
            </View>
            <View style={styles.container}>
                <TouchableOpacity
                style={styles.shippingButton}
                onPress={() => navigation.navigate('ShippingInstructions')}>
                <Text style={{color: 'white'}}> Shipping Instructions </Text>
                </TouchableOpacity>

                <TouchableOpacity
                style={styles.issuesButton}
                onPress={() => navigation.navigate('ReportIssue')}>
                <Text style={{color: 'white'}}> Report Issues </Text>
                </TouchableOpacity>
            </View>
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
        //fontFamily: 'GermaniaOne_400Regular',
        fontSize: 50,
        color: 'white',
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

  export default HomeScreen;