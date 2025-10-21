import { StyleSheet, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function ShortcutsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Quick Links</Text>
      <View style={styles.row}>
        <Shortcut label="Homework" />
        <Shortcut label="Materials" />
      </View>
      <View style={styles.row}>
        <Shortcut label="Fees" />
        <Shortcut label="Attendance" />
      </View>
      <View style={styles.row}>
        <Shortcut label="Timetable" />
        <Shortcut label="Announcements" />
      </View>
    </ScrollView>
  );
}

function Shortcut({ label }: { label: string }) {
  return (
    <View style={styles.shortcut}>
      <Text style={styles.shortcutText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  shortcut: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  shortcutText: { fontSize: 16, fontWeight: '600' },
});
