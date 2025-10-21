import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

const ROWS = [
  { time: '9:00', subject: 'Math', teacher: 'Mr. Smith' },
  { time: '10:00', subject: 'Science', teacher: 'Ms. Johnson' },
  { time: '11:00', subject: 'English', teacher: 'Mrs. Lee' },
];

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Timetable</Text>
      {ROWS.map((r, i) => (
        <View key={i} style={styles.row}>
          <Text style={styles.time}>{r.time}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.subject}>{r.subject}</Text>
            <Text style={styles.teacher}>{r.teacher}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 12, padding: 12, marginBottom: 12, alignItems: 'center' },
  time: { width: 60, fontWeight: '700' },
  subject: { fontSize: 16, fontWeight: '600' },
  teacher: { color: '#6b7280' },
});
