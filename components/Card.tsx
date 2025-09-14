import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ComponentStyles } from '../styles/components';
import { Spacing } from '../constants/spacing';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'security' | 'primary';
  style?: any;
  padding?: 'small' | 'medium' | 'large';
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  style,
  padding = 'medium',
}) => {
  const getCardStyle = () => {
    switch (variant) {
      case 'elevated':
        return ComponentStyles.cardElevated;
      case 'security':
        return ComponentStyles.cardSecurity;
      case 'primary':
        return ComponentStyles.cardPrimary;
      default:
        return ComponentStyles.card;
    }
  };

  const getPaddingStyle = () => {
    switch (padding) {
      case 'small':
        return { padding: Spacing.lg };
      case 'large':
        return { padding: Spacing['3xl'] };
      default:
        return {};
    }
  };

  return (
    <View style={[getCardStyle(), getPaddingStyle(), style]}>
      {children}
    </View>
  );
};

export default Card;
