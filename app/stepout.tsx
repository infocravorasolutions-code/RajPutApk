import Alert from '@/components/Alert';
import Button from '@/components/Button';
import Card from '@/components/Card';
import GradientBackground from '@/components/GradientBackground';
import { getEndpointUrl } from '@/constants/api';
import { Colors, Shadows } from '@/constants/colors';
import { Spacing } from '@/constants/spacing';
import { Typography } from '@/constants/typography';
import { api, useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/hooks/useAlert';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const StepOutScreen: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [attendanceId, setAttendanceId] = useState<string | null>(null);
  const { alert, showError, showSuccess, showWarning, hideAlert } = useAlert();

  useEffect(() => {
    getTodayAttendance();
  }, []);


  const getTodayAttendance = async () => {
    try {
      const response = await api.get(getEndpointUrl('DASHBOARD'));
      const today = response.data.data.attendance?.today;
      if (today && today._id) {
        setAttendanceId(today._id);
      }
    } catch (error) {
      showError('Data Error', 'Failed to get attendance data');
    }
  };

  const handleStepOut = async () => {
    if (!attendanceId) {
      showError('No Active Record', 'No active attendance record found. Please clock in first.');
      return;
    }


    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('attendanceId', attendanceId);
      formData.append('note', 'Step out from mobile app');
      formData.append('status', 'present');

      const response = await api.post(getEndpointUrl('STEP_OUT'), formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        showSuccess('Clock Out Successful', 'You have successfully clocked out for your shift!', () => {
          router.back();
        });
      } else {
        showError('Clock Out Failed', response.data.message || 'Failed to clock out. Please try again.');
      }
    } catch (error: any) {
      
      let errorMessage = 'Failed to clock out. Please try again.';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You are not authorized to perform this action.';
      } else if (error.response?.status === 404) {
        errorMessage = 'API endpoint not found. Please contact support.';
      } else if (error.response?.status >= 500) {
        errorMessage = 'Server error. Please try again later.';
      } else if (error.code === 'NETWORK_ERROR') {
        errorMessage = 'Network error. Please check your internet connection.';
      }
      
      showError('Clock Out Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground variant="background">
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.primary[600]} />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Clock Out</Text>
          <Text style={styles.subtitle}>End your shift</Text>
        </View>
        <View style={styles.placeholder} />
      </View>
      
      <Card style={styles.contentCard}>
        <View style={styles.stepOutContainer}>
          <View style={styles.iconContainer}>
            <Text style={styles.stepOutIcon}>🚪</Text>
          </View>
          <Text style={styles.stepOutText}>End Your Shift</Text>
          <Text style={styles.stepOutDescription}>
            Click to end your shift
          </Text>
          
          <Button
            title={loading ? 'Processing...' : 'Step Out'}
            onPress={handleStepOut}
            variant="danger"
            size="large"
            loading={loading}
            disabled={loading}
            icon={<Text style={styles.buttonIcon}>🚪</Text>}
            style={styles.stepOutButton}
          />
        </View>
      </Card>

      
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing['2xl'],
    paddingTop: Spacing['4xl'],
    paddingBottom: Spacing.lg,
  },
  backButton: {
    padding: Spacing.sm,
  },
  backIcon: {
    fontSize: 24,
    color: Colors.primary[600],
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...Typography.h4,
    color: Colors.security[800],
    fontWeight: '700',
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.secondary[600],
    marginTop: 2,
  },
  placeholder: {
    width: 40,
  },
  contentCard: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing.lg,
  },
  stepOutContainer: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.danger[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    ...Shadows.medium,
    borderWidth: 3,
    borderColor: Colors.danger[200],
  },
  stepOutIcon: {
    fontSize: 60,
  },
  stepOutText: {
    ...Typography.h3,
    color: Colors.security[800],
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  stepOutDescription: {
    ...Typography.body1,
    color: Colors.secondary[600],
    textAlign: 'center',
    marginBottom: Spacing['3xl'],
  },
  stepOutButton: {
    marginTop: Spacing.sm,
  },
  buttonIcon: {
    fontSize: 18,
  },
});

export default StepOutScreen;
