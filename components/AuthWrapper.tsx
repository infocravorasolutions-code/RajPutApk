import { useAuth } from '@/contexts/AuthContext';
import { router, useSegments } from 'expo-router';
import React from 'react';
import LoadingScreen from './LoadingScreen';

const AuthWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();

  React.useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(tabs)' || segments[0] === 'stepin' || segments[0] === 'stepout';

    if (!isAuthenticated && inAuthGroup) {
      // Redirect to login if trying to access protected routes
      router.replace('/login');
    } else if (isAuthenticated && (segments[0] === 'login' || !segments[0])) {
      // If user is authenticated and on login or index, go to dashboard
      router.replace('/(tabs)/dashboard');
    } else if (!isAuthenticated && !segments[0]) {
      // If user is not authenticated and on index (first time), let index handle navigation
      // This prevents premature redirects during app startup
      return;
    }
  }, [isAuthenticated, isLoading, segments]);

  // Don't show loading screen on index (splash) screen or login screen
  if (isLoading && segments[0] !== 'login' && segments.length > 0) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
};


export default AuthWrapper;
