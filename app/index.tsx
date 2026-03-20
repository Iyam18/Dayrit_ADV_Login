import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Button, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../hooks/auth-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { isLoggedIn, login } = useAuth();

  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/dashboard');
    }
  }, [isLoggedIn]);

  const handleLogin = () => {
    if (!email || !password) {
      if (Platform.OS === 'web') {
        window.alert('Please enter both email and password.');
      } else {
        Alert.alert('Error', 'Please enter both email and password.');
      }
      return;
    }
    
    if (!email.includes('@gmail')) {
      if (Platform.OS === 'web') {
        window.alert('Email must be a valid Gmail address.');
      } else {
        Alert.alert('Error', 'Email must be a valid Gmail address.');
      }
      return;
    }
    login(email);
    
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        style={[styles.input, { borderColor: '#6C63FF', backgroundColor: '#F3F0FF', color: '#3D348B' }]}
        placeholder="Email"
        placeholderTextColor="#8D86C9"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={[styles.input, { borderColor: '#6C63FF', backgroundColor: '#F3F0FF', color: '#3D348B' }]}
        placeholder="Password"
        placeholderTextColor="#8D86C9"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <View style={styles.buttonWrapper}>
        <Button title="Login" color="#6C63FF" onPress={handleLogin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#E0E7FF', 
  },
  title: {
    fontSize: 28,
    marginBottom: 24,
    color: '#3D348B', 
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  input: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 8,
    padding: 14,
    marginBottom: 18,
    fontSize: 16,
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
});
