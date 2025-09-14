import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { Spacing } from '../constants/spacing';
import { ComponentStyles } from '../styles/components';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
  disabled?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  style?: any;
}

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  error,
  disabled = false,
  multiline = false,
  numberOfLines = 1,
  icon,
  rightIcon,
  onRightIconPress,
  style,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[ComponentStyles.inputContainer, style]}>
      {label && <Text style={ComponentStyles.inputLabel}>{label}</Text>}
      
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.leftIcon}>{icon}</View>}
        
        <TextInput
          style={[
            ComponentStyles.inputField,
            icon && styles.inputWithLeftIcon,
            rightIcon && styles.inputWithRightIcon,
            isFocused && ComponentStyles.inputFieldFocused,
            error && ComponentStyles.inputFieldError,
            disabled && styles.inputDisabled,
            multiline && styles.inputMultiline,
          ]}
          placeholder={placeholder}
          placeholderTextColor={Colors.secondary[400]}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={!disabled}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          textAlignVertical="center"
        />
        
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={ComponentStyles.inputErrorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
  },
  leftIcon: {
    position: 'absolute',
    left: Spacing.lg,
    zIndex: 1,
  },
  rightIcon: {
    position: 'absolute',
    right: Spacing.lg,
    zIndex: 1,
    padding: Spacing.xs,
  },
  inputWithLeftIcon: {
    paddingLeft: Spacing['3xl'] + Spacing.sm,
  },
  inputWithRightIcon: {
    paddingRight: Spacing['3xl'] + Spacing.sm,
  },
  inputDisabled: {
    backgroundColor: Colors.secondary[50],
    color: Colors.secondary[400],
  },
  inputMultiline: {
    textAlignVertical: 'top',
    minHeight: 80,
  },
});

export default Input;
