import React from 'react';
import { FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';

const SAMPLE = [
  { id: '1', subject: 'Math', title: 'Algebra Worksheet', due: 'Tomorrow' },
  { id: '2', subject: 'Science', title: 'Lab Report', due: 'Fri' },
];

export default function HomeworkListScreen() {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={SAMPLE}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.subject} • Due {item.due}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { marginTop: 6, color: '#6b7280' },
});
