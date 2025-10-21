import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '../../theme';

export default function AttendanceScreen() {
  const { colors } = useTheme().theme;
  const data = [
    { date: '2025-10-01', present: true },
    { date: '2025-10-02', present: false },
    { date: '2025-10-03', present: true },
  ];
  const presentDays = data.filter((d) => d.present).length;
  const pct = Math.round((presentDays / data.length) * 100);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 8 }}>Attendance</Text>
        <Text style={{ color: colors.muted }}>This month: {pct}% present</Text>
      </View>
      {data.map((d, i) => (
        <View key={i} style={{ backgroundColor: colors.card, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: colors.text }}>{d.date}</Text>
          <Text style={{ color: d.present ? colors.success : colors.danger }}>{d.present ? 'Present' : 'Absent'}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
