import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { Receipts } from '../../services/receipts';

export default function ReceiptScreen() {
  const { colors } = useTheme().theme;
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onGenerate = async () => {
    setLoading(true);
    try {
      const res = await Receipts.generate({ amount: 300, items: ['f1', 'f2'], studentName: 'Demo Student' });
      setUrl(res.receiptUrl);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 16 }}>
      <TouchableOpacity onPress={onGenerate} disabled={loading} style={{ backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center', marginBottom: 16 }}>
        <Text style={{ color: 'white', fontWeight: '600' }}>{loading ? 'Generating...' : 'Generate Receipt (stub)'}</Text>
      </TouchableOpacity>
      {url && (
        <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
          <Text style={{ color: colors.muted }}>Receipt URL</Text>
          <Text style={{ color: colors.text, fontWeight: '700' }}>{url}</Text>
        </View>
      )}
    </View>
  );
}
