import { StyleSheet, ScrollView, View as RNView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useAuth } from '@/context/AuthContext';

export default function DashboardScreen() {
  const { user } = useAuth();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Hi {user?.displayName || 'Student'} 👋</Text>
      <Text style={styles.subtitle}>Here's your overview</Text>
      <RNView style={styles.grid}>
        <Card title="Upcoming Homework" value="3 due" />
        <Card title="Attendance" value="92%" />
        <Card title="Pending Fees" value="$120" />
      </RNView>
    </ScrollView>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 24, fontWeight: '700' },
  subtitle: { marginTop: 4, color: '#666' },
  grid: {
    marginTop: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    flexBasis: '48%',
    borderRadius: 12,
    padding: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: { fontSize: 14, color: '#6b7280' },
  cardValue: { fontSize: 18, fontWeight: '700', marginTop: 6 },
});
