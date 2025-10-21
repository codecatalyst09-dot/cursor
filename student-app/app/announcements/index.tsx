import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

const ANNOUNCEMENTS = [
  { id: '1', title: 'Annual Day', body: 'Annual day will be held on Nov 5.' },
  { id: '2', title: 'Exam Schedule', body: 'Mid-terms start next Monday.' },
];

export default function AnnouncementsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={ANNOUNCEMENTS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700' },
  body: { marginTop: 6, color: '#6b7280' },
});
