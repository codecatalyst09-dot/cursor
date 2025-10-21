import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../theme';

export default function AnnouncementsScreen() {
  const { colors } = useTheme().theme;
  const ann = [
    { id: '1', title: 'Sports Day', body: 'Practice starts next week', date: '2025-10-28' },
    { id: '2', title: 'Exam Notice', body: 'Mid-terms from Nov 10', date: '2025-10-22' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {ann.map((a) => (
        <View key={a.id} style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{a.title}</Text>
          <Text style={{ color: colors.muted }}>{a.body}</Text>
          <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>Date: {a.date}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
