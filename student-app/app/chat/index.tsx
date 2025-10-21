import React, { useEffect, useState } from 'react';
import { FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { collection, addDoc, serverTimestamp, onSnapshot, orderBy, query } from 'firebase/firestore';
import { getFirebase } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export default function ChatScreen() {
  const { db } = getFirebase();
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'chats', 'general', 'messages'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [db]);

  const send = async () => {
    if (!text.trim()) return;
    await addDoc(collection(db, 'chats', 'general', 'messages'), {
      text: text.trim(),
      uid: user?.uid,
      displayName: user?.displayName || 'Student',
      createdAt: serverTimestamp(),
    });
    setText('');
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        inverted
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => (
          <View style={[styles.msg, item.uid === user?.uid ? styles.me : styles.them]}>
            <Text style={styles.sender}>{item.displayName}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="Message" />
        <TouchableOpacity style={styles.send} onPress={send}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  msg: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    maxWidth: '80%',
  },
  me: { alignSelf: 'flex-end', backgroundColor: '#dcfce7' },
  them: { alignSelf: 'flex-start' },
  sender: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  inputRow: { flexDirection: 'row', padding: 8, gap: 8, backgroundColor: '#f3f4f6' },
  input: { flex: 1, backgroundColor: 'white', borderRadius: 8, paddingHorizontal: 12 },
  send: { backgroundColor: '#2563eb', paddingHorizontal: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});
