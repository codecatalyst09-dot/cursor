import React from 'react';
import { Switch, View, Text, StyleSheet } from 'react-native';
import { useColorScheme } from './useColorScheme';

export default function ThemeToggle() {
  const scheme = useColorScheme();
  // Expo template ties to system; for demo, just show the switch UI
  const [enabled, setEnabled] = React.useState(scheme === 'dark');
  return (
    <View style={styles.row}>
      <Text style={styles.label}>Dark Mode</Text>
      <Switch value={enabled} onValueChange={setEnabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  label: { fontSize: 16 },
});
