// src/screens/ContactScreen.js
import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';

export default function ContactScreen() {
  const handleEmail = () => {
    Linking.openURL('mailto:example@school.fi');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>

      <Text style={styles.text}>
        This is the contact page of the demo app. 
      </Text>

      <Text style={styles.text}>
        Teacher: Kalpana Rathod{'\n'}
        Course: Building and Deploying Cross Platform Mobile Apps
      </Text>

      <TouchableOpacity onPress={handleEmail}>
        <Text style={styles.link}>Send email: MAL00041@laurea.fi</Text>
      </TouchableOpacity>

      <Text style={styles.textSmall}>
        You can add phone number, address etc.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
  },
  textSmall: {
    fontSize: 14,
    color: '#555',
    marginTop: 24,
  },
  link: {
    color: '#788eec',
    fontWeight: '600',
    marginBottom: 8,
  },
});
