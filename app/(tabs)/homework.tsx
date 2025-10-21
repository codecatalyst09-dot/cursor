import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';

export default function HomeworkScreen() {
  const { colors } = useTheme().theme;
  const items = [
    { id: '1', subject: 'Math', title: 'Algebra Sheet', due: '2025-10-24' },
    { id: '2', subject: 'Science', title: 'Lab Report', due: '2025-10-26' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {items.map((hw) => (
        <TouchableOpacity key={hw.id} style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{hw.subject}</Text>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{hw.title}</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Due: {hw.due}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
