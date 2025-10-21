import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function EventsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Events & Calendar</Text>
      <Text style={{ color: '#6b7280' }}>Calendar view stub</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
});
