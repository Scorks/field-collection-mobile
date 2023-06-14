import React, { Component } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import firebase from '../database/firebase';

import { DEVICE_WIDTH } from '../constants/Screen';

const screenWidth = Dimensions.get('window').width;

export default class Dashboard extends Component {
  constructor() {
    super();
    this.state = { 
      uid: ''
    }
  }
  signOut = () => {
    firebase.auth().signOut().then(() => {
      this.props.navigation.navigate('Login')
    })
    .catch(error => this.setState({ errorMessage: error.message }))
  } 

  DeleteAccount = () => {

    let user = firebase.auth().currentUser;
    user
      .delete()
      .then(() => console.log("User deleted"))
      .catch((error) => console.log(error));
  } 

  render() {
    this.state = { 
      displayName: firebase.auth().currentUser.displayName,
      uid: firebase.auth().currentUser.uid
    }

    global.uid = ''
    global.barcode = ''
    global.crop = ''
    global.cultivar = ''
    global.controlMethods = ''
    global.hotspotDescription = ''
    global.otherNotes = ''
    global.imageURLs = ''
    global.recordedURI_cultivar = ''
    
    global.uid = this.state.uid

    return (
      
      
      <View style={styles.container}>

        <Image
              style={{ width: '100%', height: '40%', alignSelf: 'center', resizeMode:'contain'}}
              source={require('../assets/bugs/beetle.png')}
        />

        <Text style = {styles.textStyle}>
          Hello, {this.state.displayName}!
        </Text>

        <TouchableOpacity
          style={styles.scanningButton}
          onPress={() => this.props.navigation.navigate('Home')}>
            <Text style = {styles.buttonText}>Start Scanning</Text>
          </TouchableOpacity>

          <TouchableOpacity
          style={styles.optionsButton}
          onPress={() => this.props.navigation.navigate('Options')}>
                <Text style = {styles.buttonText}>Options</Text>
          </TouchableOpacity>

          <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => this.signOut()}>
                <Text style = {styles.buttonText}>Logout</Text>
          </TouchableOpacity>
        
      </View>
      


    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    justifyContent: 'center',
    alignItems: 'center',
    padding: 35,
    backgroundColor: '#071e22'
  },
  textStyle: {
    fontSize: 45,
    marginBottom: 20,
    color: 'white',
  },
  optionsButton: {
    height: 80,
    width: 250,
    alignItems: 'center',
    backgroundColor: '#679289',
    padding: 30,
    marginLeft: 10,
    marginRight: 10,
    elevation: 20,
    borderRadius: 20,
    marginBottom: 20,
 },
  logoutButton: {
        height: 80,
        width: 250,
        alignItems: 'center',
        backgroundColor: '#ee2e31',
        padding: 30,
        marginLeft: 10,
        marginRight: 10,
        elevation: 20,
        borderRadius: 20,
        
  },
  scanningButton: {
        height: 80,
        width: 250,
        alignItems: 'center',
        backgroundColor: '#f4c095',
        padding: 30,
        marginLeft: 10,
        marginRight: 10,
        marginBottom: 20,
        marginTop: 50,
        elevation: 20,
        borderRadius: 20,
  },
  buttonText: {
    alignItems: 'center',
    color:'white'
  },
});