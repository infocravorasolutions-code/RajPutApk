import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';
import { Typography } from '@/constants/typography';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import GradientBackground from './GradientBackground';

const LoadingScreen: React.FC = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Pulse animation
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]).start(() => pulse());
    };
    pulse();
  }, [pulseAnim, fadeAnim]);

  return (
    <GradientBackground variant="background">
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.logoContainer, { transform: [{ scale: pulseAnim }] }]}>
          <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
        </Animated.View>
        <Text style={styles.title}>Rajput Security</Text>
        <Text style={styles.subtitle}>Employee Portal</Text>
        <View style={styles.taglineContainer}>
          <Text style={styles.tagline}>Secure • Reliable • Professional</Text>
        </View>
      </Animated.View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['2xl'],
  },
  logoContainer: {
    width: 120,
    height: 120,
    // borderRadius: 60,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    // shadowOpacity: 0.15,
    // shadowRadius: 16,
    // elevation: 8,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  title: {
    ...Typography.h1,
    color: Colors.security[800],
    marginBottom: Spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  subtitle: {
    ...Typography.h4,
    color: Colors.security[600],
    marginBottom: Spacing.xl,
    textAlign: 'center',
    fontWeight: '500',
  },
  taglineContainer: {
    marginTop: Spacing.lg,
  },
  tagline: {
    ...Typography.body1,
    color: Colors.secondary[500],
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.5,
  },
});

export default LoadingScreen;
