import React, { useState } from 'react';
import { StyleSheet, TextInput, Button, Alert } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAuth } from '@/context/AuthContext';
import ThemeToggle from '@/components/ThemeToggle';
import { updateProfile } from 'firebase/auth';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.displayName ?? '');

  const save = async () => {
    try {
      if (!user) return;
      await updateProfile(user, { displayName: name.trim() });
      Alert.alert('Saved', 'Profile updated');
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Unknown error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Full Name" />
      <Button title="Save" onPress={save} />
      <View style={{ height: 24 }} />
      <Text style={styles.title}>Settings</Text>
      <ThemeToggle />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: 'white', borderRadius: 8, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' },
});
