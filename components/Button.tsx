import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Gradients } from '../constants/colors';
import { BorderRadius, Spacing } from '../constants/spacing';
import { Typography } from '../constants/typography';
import { ComponentStyles } from '../styles/components';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'security' | 'success' | 'warning' | 'danger' | 'orange' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: any;
  textStyle?: any;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [ComponentStyles.btnPrimary];
    
    switch (variant) {
      case 'secondary':
        return [ComponentStyles.btnSecondary];
      case 'security':
        return [ComponentStyles.btnSecurity];
      case 'success':
        return [ComponentStyles.btnSuccess];
      case 'warning':
        return [ComponentStyles.btnWarning];
      case 'danger':
        return [ComponentStyles.btnDanger];
      case 'orange':
        return [ComponentStyles.btnOrange];
      case 'outline':
        return [ComponentStyles.btnSecondary];
      default:
        return baseStyle;
    }
  };

  const getTextStyle = () => {
    const baseStyle = [ComponentStyles.btnPrimaryText];
    
    switch (variant) {
      case 'secondary':
        return [ComponentStyles.btnSecondaryText];
      case 'security':
        return [ComponentStyles.btnSecurityText];
      case 'success':
        return [ComponentStyles.btnSuccessText];
      case 'warning':
        return [ComponentStyles.btnWarningText];
      case 'danger':
        return [ComponentStyles.btnDangerText];
      case 'orange':
        return [ComponentStyles.btnOrangeText];
      case 'outline':
        return [ComponentStyles.btnSecondaryText];
      default:
        return baseStyle;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return ComponentStyles.btnSmall;
      case 'large':
        return {
          paddingVertical: Spacing.lg,
          paddingHorizontal: Spacing['3xl'],
        };
      default:
        return {};
    }
  };

  const getTextSizeStyle = () => {
    switch (size) {
      case 'small':
        return ComponentStyles.btnSmallText;
      case 'large':
        return {
          ...Typography.button,
          fontSize: 18,
        };
      default:
        return {};
    }
  };

  const isGradientVariant = ['primary', 'security', 'success', 'warning', 'danger', 'orange'].includes(variant);
  const isDisabled = disabled || loading;

  const buttonContent = (
    <View style={[styles.content, icon && styles.contentWithIcon]}>
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'secondary' || variant === 'outline' ? Colors.secondary[700] : Colors.white} 
        />
      ) : (
        <>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[
            getTextStyle(),
            getTextSizeStyle(),
            isDisabled && styles.disabledText,
            textStyle
          ]}>
            {title}
          </Text>
        </>
      )}
    </View>
  );

  if (isGradientVariant && !isDisabled) {
    const gradientColors = (() => {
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
        case 'orange':
          return Gradients.orange;
        default:
          return Gradients.primary;
      }
    })();

    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={[
          getButtonStyle(),
          getSizeStyle(),
          isDisabled && ComponentStyles.btnPrimaryDisabled,
          style
        ]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={gradientColors}
          style={[styles.gradient, getSizeStyle()]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          {buttonContent}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={[
        getButtonStyle(),
        getSizeStyle(),
        isDisabled && ComponentStyles.btnPrimaryDisabled,
        style
      ]}
      activeOpacity={0.8}
    >
      {buttonContent}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentWithIcon: {
    gap: Spacing.sm,
  },
  iconContainer: {
    marginRight: Spacing.xs,
  },
  gradient: {
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledText: {
    opacity: 0.6,
  },
});

export default Button;
