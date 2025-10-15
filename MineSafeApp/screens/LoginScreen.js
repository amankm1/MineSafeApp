import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function LoginScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState('Loader');

  const handleContinue = () => {
    navigation.navigate('Home', { role: selectedRole });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your Role</Text>

      <Picker
        selectedValue={selectedRole}
        onValueChange={(itemValue) => setSelectedRole(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Loader" value="Loader" />
        <Picker.Item label="Blaster" value="Blaster" />
        <Picker.Item label="Electrician" value="Electrician" />
      </Picker>

      <View style={styles.button}>
        <Button title="Continue" onPress={handleContinue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  picker: {
    marginBottom: 20,
    height: 50,
  },
  button: {
    marginTop: 10,
  },
});
