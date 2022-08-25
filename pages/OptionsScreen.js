import React, { Component } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, Dimensions, Alert } from 'react-native';
import Dialog from "react-native-dialog";
import firebase from '../database/firebase';

import { DEVICE_WIDTH } from '../constants/Screen';

const screenWidth = Dimensions.get('window').width;

export default class Options extends Component {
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

  sendLink = () => {
      console.log(this.state.email)
      firebase.auth().sendPasswordResetEmail(firebase.auth().currentUser.email).catch((error) => {
        console.log(this.state.validEmail);
        Alert.alert('Error!', error.message)
      });
        Alert.alert('Successfully sent!', 'Please check your email for the required link. If not found, check your spam folder.')
  }

  DeleteAccount = () => {
    return Alert.alert(
        "Are you sure?",
        "Clicking 'yes' will permanently delete this account and the credentials associated with it.",
        [
          // The "Yes" button
          {
            text: "Yes",
            onPress: () => {
                let user = firebase.auth().currentUser;
                user
                  .delete()
                  .then(() => console.log("User deleted"))
                  .catch((error) => console.log(error));
            
                  this.props.navigation.navigate('Login')
            },
          },
          // The "No" button
          // Does nothing but dismiss the dialog when tapped
          {
            text: "No",
          },
        ]
      );
  } 

  render() {
    this.state = { 
      displayName: firebase.auth().currentUser.displayName,
      uid: firebase.auth().currentUser.uid
    }    
    return (
      
      
      <View style={styles.container}>

        <Image
              style={{ width: '100%', height: '40%', alignSelf: 'center', resizeMode:'contain'}}
              source={require('../assets/bugs/blueHerculesBeetle.png')}
        />

        <Text style = {styles.textStyle}>
          Options
        </Text>

        <TouchableOpacity
          style={styles.scanningButton}
          onPress={() => this.sendLink()}>
            <Text style = {styles.buttonText}>Change Password</Text>
          </TouchableOpacity>

          <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => this.DeleteAccount()}>
                <Text style = {styles.buttonText}>Delete Account</Text>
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
  logoutButton: {
        height: 80,
        width: 250,
        alignItems: 'center',
        backgroundColor: '#679289',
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