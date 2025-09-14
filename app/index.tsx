import LoadingScreen from '@/components/LoadingScreen';
import { router } from 'expo-router';
import { useEffect } from 'react';

export default function IndexScreen() {
  useEffect(() => {
    // Show splash screen for 3 seconds, then navigate to login
    const timer = setTimeout(() => {
      router.replace('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return <LoadingScreen />;
}
