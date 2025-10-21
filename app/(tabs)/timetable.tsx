import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../theme';

export default function TimetableScreen() {
  const { colors } = useTheme().theme;
  const rows = [
    { day: 'Mon', subject: 'Math', time: '09:00 - 09:45', teacher: 'Mr. Smith' },
    { day: 'Mon', subject: 'Science', time: '10:00 - 10:45', teacher: 'Ms. Clark' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      {rows.map((r, i) => (
        <View key={i} style={{ backgroundColor: colors.card, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 8 }}>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{r.day}</Text>
          <Text style={{ color: colors.text, fontWeight: '700' }}>{r.subject}</Text>
          <Text style={{ color: colors.muted }}>{r.time} • {r.teacher}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
