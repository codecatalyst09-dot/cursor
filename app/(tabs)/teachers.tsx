import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { useTheme } from '../../theme';

export default function TeachersScreen() {
  const { colors } = useTheme().theme;
  const teachers = [
    { id: '1', name: 'Mr. Smith', subject: 'Math', photo: 'https://i.pravatar.cc/100?img=1', email: 'smith@school.edu' },
    { id: '2', name: 'Ms. Clark', subject: 'Science', photo: 'https://i.pravatar.cc/100?img=2', email: 'clark@school.edu' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {teachers.map((t) => (
        <View key={t.id} style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12, flexDirection: 'row' }}>
          <Image source={{ uri: t.photo }} style={{ width: 48, height: 48, borderRadius: 24, marginRight: 12 }} />
          <View>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{t.name}</Text>
            <Text style={{ color: colors.muted }}>{t.subject}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{t.email}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
