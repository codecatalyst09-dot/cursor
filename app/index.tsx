import React from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '../providers/AuthProvider';

export default function Index() {
  const { currentUser } = useAuth();
  if (currentUser) return <Redirect href="/(tabs)" />;
  return <Redirect href="/(auth)/login" />;
}
