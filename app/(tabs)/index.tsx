import { router } from 'expo-router';
import { useEffect } from 'react';

export default function HomeScreen() {
  useEffect(() => {
    // Redirect to dashboard
    router.replace('/(tabs)/dashboard');
  }, []);

  return null;
}
