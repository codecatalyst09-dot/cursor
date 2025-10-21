import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { FileUploader } from '../../../components/FileUploader';
import { useTheme } from '../../../theme';

export default function HomeworkDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme().theme;
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 8 }}>Homework #{id}</Text>
      <Text style={{ color: colors.muted, marginBottom: 16 }}>Upload your work as PDF or images.</Text>
      <FileUploader onUploaded={(url) => setSubmittedUrl(url)} />
      {submittedUrl && (
        <View style={{ marginTop: 16, backgroundColor: colors.card, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border }}>
          <Text style={{ color: colors.muted }}>Submitted:</Text>
          <Text style={{ color: colors.text, fontWeight: '700' }}>{submittedUrl}</Text>
        </View>
      )}
    </ScrollView>
  );
}
