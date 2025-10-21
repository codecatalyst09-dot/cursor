import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return <Redirect href="/(auth)/sign-in" />;
  }
  // If logged in, render the tabs root
  return <Redirect href="/(tabs)" />;
}
