import Alert from '@/components/Alert';
import Button from '@/components/Button';
import Card from '@/components/Card';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import { getEndpointUrl } from '@/constants/api';
import { Colors, Shadows } from '@/constants/colors';
import { BorderRadius, Spacing } from '@/constants/spacing';
import { Typography } from '@/constants/typography';
import { api, DashboardData, useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/hooks/useAlert';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const DashboardScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { alert, showError, showSuccess, showConfirm, hideAlert } = useAlert();

  useEffect(() => {
    // Only fetch dashboard data if user is authenticated
    if (user) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user]);

  // Refresh data when screen comes into focus (e.g., after step-out)
  useFocusEffect(
    React.useCallback(() => {
      fetchDashboardData();
    }, [])
  );

  const fetchDashboardData = async () => {
    try {
      // Only proceed if user exists (authenticated)
      if (!user) {
        setLoading(false);
        setRefreshing(false);
        return;
      }

      const response = await api.get(getEndpointUrl('DASHBOARD'));
      setDashboardData(response.data.data);
    } catch (error: any) {
      // Handle 401 specifically, but only if user is supposed to be authenticated
      if (error.response?.status === 401 && user) {
        showError('Session Expired', 'Your session has expired. Please login again.', () => {
          logout();
        });
      } else if (error.code !== 'NETWORK_ERROR' && user) {
        // Only show error if user is authenticated
        showError('Error', 'Failed to load dashboard data');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  const handleLogout = async () => {
    showConfirm(
      'Logout',
      'Are you sure you want to logout from your account?',
      () => {
        logout();
        router.replace('/login');
      }
    );
  };


  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getShiftIcon = (shift: string | undefined) => {
    if (!shift) return 'time-outline';
    
    const shiftLower = shift.toLowerCase();
    if (shiftLower.includes('morning') || shiftLower.includes('day')) return 'sunny';
    if (shiftLower.includes('evening') || shiftLower.includes('afternoon')) return 'partly-sunny';
    if (shiftLower.includes('night')) return 'moon';
    return 'time-outline';
  };

  const getShiftDisplay = (shift: string | undefined) => {
    if (!shift) return 'No Shift Assigned';
    
    // Capitalize first letter of each word
    return shift.replace(/\b\w/g, l => l.toUpperCase());
  };

  const calculateTotalTime = (startTime: string, endTime: string) => {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffMs = end.getTime() - start.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${diffHours}h ${diffMinutes}m`;
  };

  const today = dashboardData?.attendance?.today;
  
  // Handle both field name variations from API
  const stepInTime = today?.stepInTime || today?.stepIn;
  const stepOutTime = today?.stepOutTime || today?.stepOut;
  
  const isClockedIn = today && stepInTime && !stepOutTime;
  const hasSteppedInToday = today && stepInTime;
  const hasCompletedShift = today && stepInTime && stepOutTime;

  // Debug logging removed for production

  if (loading) {
    return (
      <GradientBackground variant="background">
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </GradientBackground>
    );
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary[600]} />
      
      <Header 
        userName={user?.name} 
        onLogout={handleLogout} 
      />
      
      <GradientBackground variant="background">
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
        
        <Card style={styles.welcomeCard}>
          <View style={styles.headerContent}>
            <View style={styles.welcomeInfo}>
              <View style={styles.greetingContainer}>
                <Text style={styles.welcomeText}>Welcome back</Text>
                <View style={styles.nameContainer}>
                  <Text style={styles.nameText}>{user?.name}</Text>
                  <View style={styles.nameUnderline} />
                </View>
              </View>
              <View style={styles.subtitleContainer}>
                <Text style={styles.dashboardSubtext}>Here's your dashboard overview for today</Text>
                {user?.designation && (
                  <View style={styles.roleBadge}>
                    <Text style={styles.roleText}>{user.designation}</Text>
                  </View>
                )}
              </View>
              <View style={styles.shiftInfo}>
                <View style={styles.shiftTag}>
                  <View style={styles.shiftIconContainer}>
                    <Ionicons 
                      name={getShiftIcon(today?.shift || user?.shift) as any} 
                      size={16} 
                      color={Colors.warning[700]} 
                    />
                  </View>
                  <Text style={styles.shiftText}>{getShiftDisplay(today?.shift || user?.shift)}</Text>
                </View>
              </View>
            </View>
            <View style={styles.dateTimeContainer}>
              <View style={styles.timeCard}>
                <Text style={styles.currentDate}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</Text>
                <Text style={styles.currentTime}>{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Attendance Status Section */}
        <View style={styles.attendanceSection}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name="analytics-outline" size={20} color={Colors.security[600]} />
              <Text style={styles.sectionTitle}>Today's Attendance</Text>
            </View>
            <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
              <Ionicons name="refresh" size={16} color={Colors.primary[600]} />
            </TouchableOpacity>
          </View>

          {hasCompletedShift ? (
            <Card style={styles.completedCard}>
              <View style={styles.completedContainer}>
                <View style={styles.statusIconContainer}>
                  <Ionicons name="checkmark-circle" size={32} color={Colors.success[600]} />
                </View>
                <Text style={styles.statusText}>Shift Completed</Text>
                <Text style={styles.timeText}>
                  {formatTime(stepInTime)} - {formatTime(stepOutTime)}
                </Text>
                <View style={styles.totalTimeContainer}>
                  <Text style={styles.totalTimeText}>
                    Total Time: {calculateTotalTime(stepInTime, stepOutTime)}
                  </Text>
                </View>
              </View>
            </Card>
          ) : hasSteppedInToday ? (
            <Card style={styles.clockedInCard}>
              <View style={styles.clockedInContainer}>
                <View style={styles.statusIconContainer}>
                  <Ionicons name="time" size={32} color={Colors.warning[600]} />
                </View>
                <Text style={styles.statusText}>You're Clocked In</Text>
                <Text style={styles.timeText}>
                  Started at {formatTime(stepInTime)}
                </Text>
                <View style={styles.shiftInfoContainer}>
                  <Text style={styles.shiftInfoText}>Shift: {getShiftDisplay(today?.shift)} | Status: Working</Text>
                </View>
                <Button
                  title="End My Shift"
                  onPress={() => router.push('/stepout')}
                  variant="danger"
                  size="large"
                  style={styles.endShiftButton}
                />
              </View>
            </Card>
          ) : (
            <Card style={styles.notClockedInCard}>
              <View style={styles.notClockedInContainer}>
                <View style={styles.statusIconContainer}>
                  <Ionicons name="camera-outline" size={32} color={Colors.primary[600]} />
                </View>
                <Text style={styles.statusText}>Ready to Start?</Text>
                <Text style={styles.statusSubtext}>Take a photo to clock in for your shift</Text>
                <Button
                  title="Start My Shift"
                  onPress={() => router.push('/stepin')}
                  variant="orange"
                  size="large"
                  icon={<Text style={styles.buttonIcon}>📷</Text>}
                  style={styles.actionButton}
                />
              </View>
            </Card>
          )}
        </View>

        {/* Statistics */}
        <Card style={styles.statsContainer}>
          <Text style={styles.cardTitle}>Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {dashboardData?.attendance?.statistics?.totalDays || 0}
              </Text>
              <Text style={styles.statLabel}>Total Days</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {dashboardData?.attendance?.statistics?.presentDays || 0}
              </Text>
              <Text style={styles.statLabel}>Present</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {dashboardData?.attendance?.statistics?.absentDays || 0}
              </Text>
              <Text style={styles.statLabel}>Absent</Text>
            </View>
          </View>
        </Card>

        {/* Employee Info */}
        <Card variant="primary" style={styles.infoCard}>
          <Text style={styles.cardTitle}>Employee Information</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Employee Code</Text>
              <Text style={styles.infoValue}>{user?.empCode}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Designation</Text>
              <Text style={styles.infoValue}>{user?.designation}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Shift</Text>
              <Text style={styles.infoValue}>{user?.shift}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Category</Text>
              <Text style={styles.infoValue}>{user?.category}</Text>
            </View>
          </View>
        </Card>
        </ScrollView>
        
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: Colors.primary[600],
  },
  scrollContainer: {
    flex: 1,
    marginTop: 90, // Reduced space for header
  },
  scrollContent: {
    paddingTop: 20, // Minimal gap after header
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...Typography.body1,
    color: Colors.secondary[600],
    fontWeight: '500',
  },
  welcomeCard: {
    marginHorizontal: Spacing['2xl'],
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.card,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  welcomeInfo: {
    flex: 1,
  },
  welcomeText: {
    ...Typography.body1,
    color: Colors.secondary[500],
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  nameText: {
    ...Typography.h2,
    color: Colors.security[800],
    fontWeight: '700',
    fontSize: 26,
    letterSpacing: -0.3,
    lineHeight: 32,
  },
  dashboardSubtext: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginTop: Spacing.xs,
  },
  shiftInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  shiftTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning[200],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 25,
    marginRight: Spacing.sm,
    ...Shadows.soft,
  },
  shiftIcon: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  shiftText: {
    ...Typography.caption,
    color: Colors.warning[800],
    fontWeight: '600',
  },
  shiftTime: {
    ...Typography.caption,
    color: Colors.secondary[600],
  },
  dateTimeContainer: {
    alignItems: 'flex-end',
  },
  currentDate: {
    ...Typography.h6,
    color: Colors.security[800],
    fontWeight: '700',
  },
  currentTime: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginTop: Spacing.xs,
  },
  attendanceSection: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
    color: Colors.primary[600],
  },
  sectionTitle: {
    ...Typography.h5,
    color: Colors.security[800],
  },
  refreshButton: {
    backgroundColor: Colors.primary[50],
    padding: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  refreshIcon: {
    fontSize: 16,
    color: Colors.primary[600],
  },
  clockedInCard: {
    backgroundColor: Colors.success[50],
    borderWidth: 2,
    borderColor: Colors.success[300],
    ...Shadows.medium,
  },
  completedCard: {
    backgroundColor: Colors.success[50],
    borderWidth: 1,
    borderColor: Colors.success[200],
    ...Shadows.success,
  },
  notClockedInCard: {
    backgroundColor: Colors.primary[50],
    borderWidth: 1,
    borderColor: Colors.primary[200],
    ...Shadows.subtle,
  },
  clockedInContainer: {
    alignItems: 'center',
  },
  completedContainer: {
    alignItems: 'center',
  },
  notClockedInContainer: {
    alignItems: 'center',
  },
  statusIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 3,
    borderColor: Colors.primary[100],
  },
  statusIcon: {
    fontSize: 50,
  },
  statusText: {
    ...Typography.h4,
    color: Colors.security[800],
    marginBottom: Spacing.sm,
    textAlign: 'center',
    fontWeight: '700',
  },
  statusSubtext: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  timeText: {
    ...Typography.body1,
    color: Colors.secondary[600],
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  shiftInfoContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: 12,
    marginBottom: Spacing['2xl'],
    borderWidth: 2,
    borderColor: Colors.success[300],
    ...Shadows.soft,
  },
  shiftInfoText: {
    ...Typography.body2,
    color: Colors.success[700],
    fontWeight: '600',
  },
  totalTimeContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary[300],
    ...Shadows.soft,
  },
  totalTimeText: {
    ...Typography.body2,
    color: Colors.primary[700],
    fontWeight: '600',
  },
  actionButton: {
    marginTop: Spacing.sm,
  },
  endShiftButton: {
    marginTop: Spacing.md,
  },
  buttonIcon: {
    fontSize: 18,
  },
  statsContainer: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing.lg,
    ...Shadows.medium,
  },
  cardTitle: {
    ...Typography.h5,
    color: Colors.security[800],
    marginBottom: Spacing.lg,
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    ...Typography.h2,
    color: Colors.primary[600],
    fontWeight: '800',
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.secondary[600],
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  infoCard: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing['4xl'],
    ...Shadows.medium,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  infoItem: {
    width: '48%',
  },
  infoLabel: {
    ...Typography.caption,
    color: Colors.secondary[600],
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
  infoValue: {
    ...Typography.body2,
    color: Colors.security[800],
    fontWeight: '600',
  },
  // Modern UI Elements
  greetingContainer: {
    marginBottom: Spacing.md,
  },
  nameContainer: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  nameUnderline: {
    height: 3,
    backgroundColor: Colors.primary[500],
    borderRadius: 2,
    marginTop: 4,
    width: '100%',
  },
  subtitleContainer: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  roleBadge: {
    backgroundColor: Colors.primary[100],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
    ...Shadows.card,
  },
  roleText: {
    ...Typography.caption,
    color: Colors.primary[700],
    fontWeight: '600',
    fontSize: 12,
  },
  shiftIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.warning[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
    ...Shadows.subtle,
  },
  timeCard: {
    backgroundColor: Colors.primary[50],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 16,
    alignItems: 'center',
    ...Shadows.card,
    borderWidth: 1,
    borderColor: Colors.primary[100],
  },
});

export default DashboardScreen;
