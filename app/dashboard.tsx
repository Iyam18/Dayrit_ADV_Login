import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../hooks/auth-context';

export default function DashboardScreen() {
  const router = useRouter();
  const { isLoggedIn, email, logout } = useAuth();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace('/');
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    logout();
    
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back {email}!</Text>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.buttonWrapper}>
        <Button title="Go to Profile" color="#6C63FF" onPress={() => router.push('/profile')} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Logout" color="#3D348B" onPress={handleLogout} />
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
    marginBottom: 16,
    color: '#3D348B',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  email: {
    fontSize: 18,
    marginBottom: 24,
    color: '#6C63FF',
  },
  buttonWrapper: {
    width: '100%',
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
