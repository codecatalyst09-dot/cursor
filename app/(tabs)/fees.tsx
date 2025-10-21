import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../theme';
import { StripePayments } from '../../services/payments/stripe';

export default function FeesScreen() {
  const { colors } = useTheme().theme;
  const [paid, setPaid] = useState<number>(180);
  const total = 300;
  const pending = total - paid;
  const [loading, setLoading] = useState(false);

  const onPay = async () => {
    setLoading(true);
    try {
      const res = await StripePayments.pay(pending);
      if (res.success) {
        setPaid(total);
        Alert.alert('Payment successful', `Paid $${pending}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 8 }}>Fees Summary</Text>
        <Text style={{ color: colors.muted }}>Total: ${total}</Text>
        <Text style={{ color: colors.muted }}>Paid: ${paid}</Text>
        <Text style={{ color: colors.muted }}>Pending: ${pending}</Text>
      </View>
      <TouchableOpacity onPress={onPay} disabled={loading || pending <= 0} style={{ backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontWeight: '600' }}>{loading ? 'Processing...' : pending > 0 ? 'Pay Now (Stripe stub)' : 'All Paid'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
