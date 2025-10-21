import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function FeesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fees</Text>
      <View style={styles.card}>
        <Row label="Total" value="$800" />
        <Row label="Paid" value="$680" />
        <Row label="Pending" value="$120" />
      </View>
      <Text style={{ marginTop: 8, color: '#6b7280' }}>Payments integration stub (Razorpay/Stripe)</Text>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  label: { color: '#6b7280' },
  value: { fontWeight: '700' },
});
