import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../theme';

export default function RegisterScreen() {
  const { colors } = useTheme().theme;
  const { register, isAuthenticating } = useAuth();
  const [name, setName] = useState('Demo Student');
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('password');
  const [className, setClassName] = useState('Grade 10 - A');

  const onSubmit = async () => {
    await register({ name, email, password, className });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 24 }}>Create account</Text>
      <TextInput
        placeholder="Full name"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}
      />
      <TextInput
        placeholder="Email"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor={colors.muted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}
      />
      <TextInput
        placeholder="Class (e.g., Grade 10 - A)"
        placeholderTextColor={colors.muted}
        value={className}
        onChangeText={setClassName}
        style={{ backgroundColor: colors.card, color: colors.text, padding: 14, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: colors.border }}
      />
      <TouchableOpacity onPress={onSubmit} disabled={isAuthenticating} style={{ backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center' }}>
        {isAuthenticating ? <ActivityIndicator color="#fff" /> : <Text style={{ color: 'white', fontWeight: '600' }}>Register</Text>}
      </TouchableOpacity>
      <View style={{ flexDirection: 'row', marginTop: 16 }}>
        <Text style={{ color: colors.muted }}>Already have an account? </Text>
        <Link href="/(auth)/login" style={{ color: colors.primary, fontWeight: '600' }}>Sign In</Link>
      </View>
    </View>
  );
}
