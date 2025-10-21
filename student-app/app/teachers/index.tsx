import React from 'react';
import { FlatList, Image, StyleSheet, View as RNView } from 'react-native';
import { Text, View } from '@/components/Themed';

const TEACHERS = [
  { id: '1', name: 'Mr. Smith', subject: 'Math' },
  { id: '2', name: 'Ms. Johnson', subject: 'Science' },
];

export default function TeachersScreen() {
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={TEACHERS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <RNView style={styles.card}>
            <Image source={{ uri: 'https://via.placeholder.com/48' }} style={styles.avatar} />
            <RNView>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{item.subject}</Text>
            </RNView>
          </RNView>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 12, borderRadius: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#e5e7eb' },
  name: { fontSize: 16, fontWeight: '700' },
  meta: { marginTop: 2, color: '#6b7280' },
});
