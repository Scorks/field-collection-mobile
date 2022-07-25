import { StyleSheet, Text, View, Button } from 'react-native';

function ShippingInstructions({ navigation }) { // navigation prop is passed in to every screen component
    return (
      <View style={styles.home}>
        <Text>Shipping Instructions!</Text>
        <Button
          title="Go to Home"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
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

  export default ShippingInstructions;