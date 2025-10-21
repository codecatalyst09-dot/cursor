import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';

export default function NotesScreen() {
  const { colors } = useTheme().theme;
  const notes = [
    { id: '1', subject: 'Math', title: 'Trigonometry Basics', url: '#' },
    { id: '2', subject: 'Science', title: 'Periodic Table', url: '#' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {notes.map((n) => (
        <TouchableOpacity key={n.id} style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{n.subject}</Text>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{n.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
