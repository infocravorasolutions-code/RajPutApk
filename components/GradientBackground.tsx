import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from '../constants/colors';

interface GradientBackgroundProps {
  children: React.ReactNode;
  variant?: 'primary' | 'security' | 'background' | 'success' | 'warning' | 'danger';
  style?: any;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({ 
  children, 
  variant = 'background',
  style 
}) => {
  const getGradientColors = () => {
    switch (variant) {
      case 'primary':
        return Gradients.primary;
      case 'security':
        return Gradients.security;
      case 'success':
        return Gradients.success;
      case 'warning':
        return Gradients.warning;
      case 'danger':
        return Gradients.danger;
      case 'background':
      default:
        return Gradients.background;
    }
  };

  return (
    <LinearGradient
      colors={getGradientColors()}
      style={[styles.container, style]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default GradientBackground;
