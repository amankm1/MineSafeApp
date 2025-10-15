import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Image, TextInput, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ReportScreen() {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted === false) {
      Alert.alert('Permission required', 'Camera roll access is needed to upload hazard photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!image && !description) {
      Alert.alert('Incomplete', 'Please provide at least an image or description.');
      return;
    }

    Alert.alert('Hazard Reported', 'Thank you for reporting. Safety first!');
    setImage(null);
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚠️ Report a Hazard</Text>

      <Button title="📷 Pick Image/Video" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={styles.preview} />}

      <TextInput
        placeholder="Describe the hazard (optional)"
        style={styles.input}
        multiline
        numberOfLines={4}
        value={description}
        onChangeText={setDescription}
      />

      <Button title="✅ Submit Report" onPress={handleSubmit} color="green" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  preview: {
    width: '100%',
    height: 200,
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 15,
    textAlignVertical: 'top',
  },
});
