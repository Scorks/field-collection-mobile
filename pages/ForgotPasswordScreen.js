import React, { Component } from 'react'
import { Text, View, Alert, TextInput, Button, StyleSheet } from 'react-native'
import firebase from '../database/firebase';

class ForgotPassword extends Component {
  constructor() {
    super();
    this.state = { 
      email: '',
      validEmail: 1,
    }
  }

  updateInputVal = (val, prop) => {
    const state = this.state;
    state[prop] = val;
    this.setState(state);
  }


  
  sendLink = () => {
    this.updateInputVal(1, 'validEmail')
      firebase.auth().sendPasswordResetEmail(this.state.email).catch((error) => {
        this.updateInputVal(0, 'validEmail')
        console.log(this.state.validEmail);
        Alert.alert('Error!', error.message)
      });
      if(this.state.validEmail == 1) {
        Alert.alert('Successfully sent!', 'Please check your email for the required link. If not found, check your spam folder.')
      }
  }
  
  render() {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TextInput
          style={styles.input}
          placeholder="Enter your email here..."
          value={this.state.email}
          onChangeText={(val) => this.updateInputVal(val, 'email')}
        />

        <Button
          color="#3740FE"
          title="reset password!"
          onPress={() => this.sendLink()}
        />   
      </View>
    )
  }
}

const styles = StyleSheet.create({
  input: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    borderRadius: 5,
  },
});

export default ForgotPassword