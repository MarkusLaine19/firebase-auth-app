// src/screens/WelcomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { signOut, auth } from '../firebaseConfig';

export default function WelcomeScreen({ navigation, user }) {
  const email = user?.email ?? '';

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <Text style={styles.subtitle}>You are logged in as:</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Contact')}
      >
        <Text style={styles.primaryButtonText}>Go to Contact page</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#444',
  },
  email: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#222',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  logoutButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#c00',
    fontWeight: '600',
  },
});
