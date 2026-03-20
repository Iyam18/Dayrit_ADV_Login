import { useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../hooks/auth-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { email } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.info}>Email: {email}</Text>
      <Text style={styles.info}>Account Status: Active</Text>
      <View style={styles.buttonWrapper}>
        <Button title="Back" color="#6C63FF" onPress={() => router.back()} />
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
  info: {
    fontSize: 18,
    marginBottom: 12,
    color: '#6C63FF',
  },
  buttonWrapper: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
});
