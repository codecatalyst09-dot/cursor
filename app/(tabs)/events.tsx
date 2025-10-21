import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../theme';

export default function EventsScreen() {
  const { colors } = useTheme().theme;
  const events = [
    { id: '1', title: 'Science Fair', when: '2025-11-05', where: 'Auditorium' },
    { id: '2', title: 'Art Exhibition', when: '2025-12-01', where: 'Hall B' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {events.map((e) => (
        <View key={e.id} style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{e.title}</Text>
          <Text style={{ color: colors.muted }}>When: {e.when}</Text>
          <Text style={{ color: colors.muted }}>Where: {e.where}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
