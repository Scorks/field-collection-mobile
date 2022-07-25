import { StyleSheet, Text, View, Button } from 'react-native';

function HomeScreen({ navigation }) { // navigation prop is passed in to every screen component
    return (
      <View style={styles.home}>
        <Text>Home Screen!</Text>
        <Button
          title="Go to Shipping Instructions"
          onPress={() => navigation.navigate('ShippingInstructions')}
        />
        <Button
          title="Go to Report Issues"
          onPress={() => navigation.navigate('ReportIssue')}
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

  export default HomeScreen;