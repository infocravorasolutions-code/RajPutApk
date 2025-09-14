import React from 'react';
import { Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Shadows } from '../constants/colors';
import { Spacing } from '../constants/spacing';
import { Typography } from '../constants/typography';

interface AlertProps {
  visible: boolean;
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  buttons?: Array<{
    text: string;
    onPress: () => void;
    style?: 'default' | 'cancel' | 'destructive';
  }>;
}

const { width } = Dimensions.get('window');

const Alert: React.FC<AlertProps> = ({
  visible,
  title,
  message,
  type = 'info',
  onClose,
  buttons = [{ text: 'OK', onPress: onClose }],
}) => {
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          icon: '✅',
          iconColor: Colors.success[600],
          borderColor: Colors.success[300],
          backgroundColor: Colors.success[50],
        };
      case 'error':
        return {
          icon: '❌',
          iconColor: Colors.danger[600],
          borderColor: Colors.danger[300],
          backgroundColor: Colors.danger[50],
        };
      case 'warning':
        return {
          icon: '⚠️',
          iconColor: Colors.warning[600],
          borderColor: Colors.warning[300],
          backgroundColor: Colors.warning[50],
        };
      default:
        return {
          icon: 'ℹ️',
          iconColor: Colors.primary[600],
          borderColor: Colors.primary[300],
          backgroundColor: Colors.primary[50],
        };
    }
  };

  const typeStyles = getTypeStyles();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.alertContainer, { borderColor: typeStyles.borderColor }]}>
          <View style={[styles.iconContainer, { backgroundColor: typeStyles.backgroundColor }]}>
            <Text style={styles.icon}>{typeStyles.icon}</Text>
          </View>
          
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          
          <View style={styles.buttonContainer}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.button,
                  button.style === 'destructive' && styles.destructiveButton,
                  button.style === 'cancel' && styles.cancelButton,
                ]}
                onPress={button.onPress}
              >
                <Text
                  style={[
                    styles.buttonText,
                    button.style === 'destructive' && styles.destructiveButtonText,
                    button.style === 'cancel' && styles.cancelButtonText,
                  ]}
                >
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['2xl'],
  },
  alertContainer: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: Spacing['2xl'],
    width: width - 80,
    maxWidth: 400,
    borderWidth: 2,
    ...Shadows.strong,
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  icon: {
    fontSize: 30,
  },
  title: {
    ...Typography.h5,
    color: Colors.security[800],
    textAlign: 'center',
    marginBottom: Spacing.sm,
    fontWeight: '700',
  },
  message: {
    ...Typography.body1,
    color: Colors.secondary[600],
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: Spacing.md,
  },
  button: {
    flex: 1,
    backgroundColor: Colors.primary[600],
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
    ...Shadows.soft,
  },
  destructiveButton: {
    backgroundColor: Colors.danger[600],
  },
  cancelButton: {
    backgroundColor: Colors.secondary[200],
  },
  buttonText: {
    ...Typography.button,
    color: Colors.white,
    fontWeight: '600',
  },
  destructiveButtonText: {
    color: Colors.white,
  },
  cancelButtonText: {
    color: Colors.secondary[700],
  },
});

export default Alert;
