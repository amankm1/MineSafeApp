import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  const { role } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {role}!</Text>
      <Text style={styles.subtitle}>Choose an option:</Text>

      <View style={styles.button}>
        <Button
  title="🧾 Daily Checklist"
  onPress={() => navigation.navigate('Checklist', { role })}
/>
      </View>

      <View style={styles.button}>
        <Button
          title="🎥 Video of the Day"
          onPress={() => navigation.navigate('Video')}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="⚠️ Report Hazard"
          onPress={() => navigation.navigate('Report')}
        />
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
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    marginVertical: 10,
  },
});
