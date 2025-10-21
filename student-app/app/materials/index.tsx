import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, View } from '@/components/Themed';

const MATERIALS = [
  { id: '1', subject: 'Math', name: 'Chapter 3 Notes.pdf' },
  { id: '2', subject: 'Science', name: 'Photosynthesis.pptx' },
];

export default function MaterialsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={MATERIALS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.meta}>{item.subject}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { marginTop: 6, color: '#6b7280' },
});
