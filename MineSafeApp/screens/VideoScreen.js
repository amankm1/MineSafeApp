import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';

export default function VideoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎥 Video of the Day</Text>
      <WebView
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        source={{ uri: 'https://www.youtube.com/embed/SKMKKLUnFmI' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  webview: {
    width: Dimensions.get('window').width,
    height: 250,
  },
});
