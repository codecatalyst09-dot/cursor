import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../theme';

export default function ProfileScreen() {
  const { currentUser, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { colors } = theme;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.muted }}>Name</Text>
        <Text style={{ color: colors.text, fontWeight: '700' }}>{currentUser?.name}</Text>
      </View>
      <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.muted }}>Email</Text>
        <Text style={{ color: colors.text, fontWeight: '700' }}>{currentUser?.email}</Text>
      </View>
      <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.muted }}>Class</Text>
        <Text style={{ color: colors.text, fontWeight: '700' }}>{currentUser?.className}</Text>
      </View>
      <TouchableOpacity onPress={toggleTheme} style={{ backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ color: 'white', fontWeight: '600' }}>Toggle Dark Mode</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={signOut} style={{ backgroundColor: colors.danger, padding: 14, borderRadius: 12, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '600' }}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
