import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../theme';

const Card: React.FC<{ title: string; value?: string; onPress?: () => void }> = ({ title, value, onPress }) => {
  const { colors } = useTheme().theme;
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ flex: 1, backgroundColor: colors.card, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginRight: 12 }}>
      <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 6 }}>{title}</Text>
      {value ? <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>{value}</Text> : null}
    </TouchableOpacity>
  );
};

export default function DashboardScreen() {
  const { currentUser } = useAuth();
  const { colors } = useTheme().theme;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <Image source={{ uri: currentUser?.photoUrl || 'https://avatars.githubusercontent.com/u/9919?s=200&v=4' }} style={{ width: 56, height: 56, borderRadius: 28, marginRight: 12 }} />
        <View>
          <Text style={{ color: colors.muted, fontSize: 12 }}>Hello,</Text>
          <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>{currentUser?.name ?? 'Student'}</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>{currentUser?.className ?? 'Unknown class'}</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        <Card title="Pending Homework" value="3" />
        <Card title="Attendance" value="92%" />
      </View>
      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        <Card title="Due Fees" value="$120" />
        <Card title="Events this week" value="2" />
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16, marginBottom: 12 }}>Upcoming Homework</Text>
        {[1, 2, 3].map((i) => (
          <View key={i} style={{ paddingVertical: 10, borderTopWidth: i === 1 ? 0 : 1, borderColor: colors.border }}>
            <Text style={{ color: colors.text, fontWeight: '600' }}>Math Worksheet #{i}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>Due: Tomorrow</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
