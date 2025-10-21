import React from 'react';
import { Dimensions, StyleSheet, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { BarChart, PieChart } from 'react-native-chart-kit';

export default function AttendanceScreen() {
  const width = Dimensions.get('window').width - 32;

  const pieData = [
    { name: 'Present', population: 46, color: '#22c55e', legendFontColor: '#333', legendFontSize: 12 },
    { name: 'Absent', population: 4, color: '#ef4444', legendFontColor: '#333', legendFontSize: 12 },
  ];

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{ data: [1, 1, 0, 1, 1] }],
  };

  const chartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
    barPercentage: 0.6,
  } as const;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Attendance</Text>
      <View style={styles.card}>
        <Text style={styles.section}>This Month</Text>
        <PieChart
          data={pieData}
          width={width}
          height={180}
          accessor={'population'}
          backgroundColor={'transparent'}
          chartConfig={chartConfig}
          paddingLeft={'4'}
        />
      </View>
      <View style={styles.card}>
        <Text style={styles.section}>This Week</Text>
        <BarChart
          data={barData}
          width={width}
          height={200}
          chartConfig={chartConfig}
          fromZero
          showBarTops
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  section: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 12, marginBottom: 16 },
});
