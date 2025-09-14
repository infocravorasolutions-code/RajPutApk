import Alert from '@/components/Alert';
import Button from '@/components/Button';
import Card from '@/components/Card';
import GradientBackground from '@/components/GradientBackground';
import Input from '@/components/Input';
import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';
import { Typography } from '@/constants/typography';
import { useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/hooks/useAlert';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { alert, showError, showSuccess, hideAlert } = useAlert();

  const handleLogin = async () => {
    if (!email || !password) {
      showError('Validation Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const success = await login(email, password);

      if (success) {
        router.replace('/(tabs)/dashboard');
      } else {
        showError('Login Failed', 'Invalid credentials. Please check your email and password.');
      }
    } catch (error) {
      showError('Network Error', 'Unable to connect to server. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground variant="background">
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
            </View>
            <Text style={styles.title}>Rajput Security</Text>
            <Text style={styles.subtitle}>Employee Portal</Text>
            <Text style={styles.description}>
              Secure access to your attendance and work management
            </Text>
            <View style={styles.welcomeBadge}>
              <Text style={styles.welcomeBadgeText}>Welcome Back</Text>
            </View>
          </View>

          <Card variant="elevated" style={styles.formCard}>
            <View style={styles.form}>
              <Input
                label="Email or Employee Code"
                placeholder="Enter your email or employee code"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                icon={<Ionicons name="person-outline" size={22} color={Colors.primary[600]} />}
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                icon={<Ionicons name="lock-closed-outline" size={22} color={Colors.primary[600]} />}
                rightIcon={
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons 
                      name={showPassword ? "eye-outline" : "eye-off-outline"} 
                      size={22} 
                      color={Colors.secondary[500]} 
                    />
                  </TouchableOpacity>
                }
              />

              <Button
                title={loading ? 'Signing In...' : 'Sign In'}
                onPress={handleLogin}
                variant="orange"
                size="medium"
                loading={loading}
                disabled={loading}
                style={styles.loginButton}
                icon={<Ionicons name="shield-checkmark-outline" size={20} color={Colors.white} />}
              />
            </View>
          </Card>

          <View style={styles.footer}>
            <View style={styles.securityBadge}>
              <Ionicons name="shield-checkmark-outline" size={16} color={Colors.primary[600]} />
              <Text style={styles.securityText}>Secure & Encrypted Connection</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      
      {alert && (
        <Alert
          visible={!!alert}
          title={alert.title}
          message={alert.message}
          type={alert.type}
          onClose={hideAlert}
          buttons={alert.buttons}
        />
      )}
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing['4xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['4xl'],
  },
  logoContainer: {
    width: 100,
    height: 100,
    // borderRadius: 50,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    // shadowOpacity: 0.15,
    // shadowRadius: 20,
    // elevation: 10,
    // borderWidth: 3,
    borderColor: Colors.primary[100],
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  title: {
    ...Typography.h1,
    color: Colors.security[800],
    marginBottom: Spacing.sm,
    textAlign: 'center',
    fontWeight: '800',
  },
  subtitle: {
    ...Typography.h4,
    color: Colors.security[600],
    marginBottom: Spacing.lg,
    textAlign: 'center',
    fontWeight: '600',
  },
  description: {
    ...Typography.body1,
    color: Colors.secondary[600],
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  welcomeBadge: {
    backgroundColor: Colors.primary[100],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary[200],
    alignSelf: 'center',
  },
  welcomeBadgeText: {
    ...Typography.caption,
    color: Colors.primary[700],
    fontWeight: '600',
    fontSize: 12,
  },
  formCard: {
    marginBottom: Spacing['3xl'],
  },
  form: {
    gap: Spacing.lg,
  },
  inputIcon: {
    fontSize: 22,
    color: Colors.primary[600],
  },
  eyeIcon: {
    fontSize: 22,
    color: Colors.secondary[500],
  },
  loginButton: {
    marginTop: Spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: Spacing['2xl'],
  },
  shieldIcon: {
    fontSize: 18,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.orange[100],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.orange[200],
  },
  securityIcon: {
    fontSize: 16,
    marginRight: Spacing.sm,
  },
  securityText: {
    ...Typography.caption,
    color: Colors.orange[800],
    fontWeight: '600',
  },
});

export default LoginScreen;
