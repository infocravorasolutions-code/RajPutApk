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
import { openCamera, openImageLibrary } from '@/utils/cameraUtils';
import { LocationData } from '@/utils/locationUtils';
import { getLocationWithFallback } from '@/utils/locationUtilsSimple';
import { checkPermissionStatus } from '@/utils/permissionUtils';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const StepInScreen: React.FC = () => {
  const { user } = useAuth();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const { alert, showError, showSuccess, showWarning, hideAlert } = useAlert();

  useEffect(() => {
    initializeScreen();
  }, []);

  const initializeScreen = async () => {
    // Check permissions first
    const permissionStatus = await checkPermissionStatus();
    console.log('StepIn: Permission status at startup:', permissionStatus);
    
    // Start location and clock-in checks
    getLocation();
    checkIfAlreadyClockedIn();
  };

  const checkIfAlreadyClockedIn = async () => {
    try {
      const dashboardResponse = await api.get(getEndpointUrl('DASHBOARD'));
      const today = dashboardResponse.data.data.attendance?.today;
      
      // Handle both field name variations from API
      const stepInTime = today?.stepInTime || today?.stepIn;
      const stepOutTime = today?.stepOutTime || today?.stepOut;
      
      if (today && stepInTime) {
        showError('Already Clocked In', 'You have already clocked in today. Please clock out first before clocking in again.', () => {
          router.back();
        });
        return;
      }
    } catch (error) {
      // Continue with step-in screen if status check fails
    }
  };

  const getLocation = async () => {
    try {
      setLocationLoading(true);
      console.log('StepIn: Starting simplified location request...');
      
      // Try the simple, reliable location method first
      const locationData = await getLocationWithFallback();
      
      if (locationData) {
        console.log('StepIn: Location data received:', {
          lat: locationData.latitude,
          lng: locationData.longitude,
          accuracy: locationData.accuracy,
          address: locationData.address
        });
        
        setLocation(locationData);
        
        // Show success message
        showSuccess(
          'Location Captured', 
          `Location: ${locationData.address || 'Coordinates captured successfully'}`
        );
      } else {
        // If simple method fails, inform user but don't block
        console.log('StepIn: Location failed, allowing clock-in without location');
        showWarning(
          'Location Not Available', 
          'Unable to get your current location. You can still clock in, but your location will not be recorded. This may be due to being indoors or poor GPS signal.',
          () => {
            // Option to retry
            getLocation();
          }
        );
      }
    } catch (error: any) {
      console.error('StepIn: Location error:', error);
      
      // Always allow user to proceed without location
      showWarning(
        'Location Error', 
        'Location services encountered an error. You can still clock in, but your location will not be recorded.',
        () => {
          // Option to retry
          getLocation();
        }
      );
    } finally {
      setLocationLoading(false);
    }
  };

  const handleCameraCapture = async () => {
    try {
      const response = await openCamera();
      setCapturedImage(response.uri);
    } catch (error: any) {
      // For camera issues, show a more helpful message
      if (error.message?.includes('Please use Gallery')) {
        showWarning(
          'Camera Workaround', 
          'Please take a photo with your device camera app first, then use the Gallery button to select it.',
          undefined,
          [
            { text: 'Open Gallery', onPress: handleImageLibrary },
            { text: 'OK', style: 'cancel' }
          ]
        );
      } else {
        showError('Camera Error', 'Failed to access camera: ' + error.message);
      }
    }
  };

  const handleImageLibrary = async () => {
    try {
      const response = await openImageLibrary();
      setCapturedImage(response.uri);
      showSuccess('Image Selected', 'Photo selected successfully! You can now proceed with clock-in.');
    } catch (error: any) {
      showError('Gallery Error', 'Failed to select image from gallery: ' + error.message);
    }
  };

  const handleStepIn = async () => {
    if (!capturedImage) {
      showError('Validation Error', 'Please capture or select an image first');
      return;
    }

    // If no location, show warning but allow step-in with fallback
    if (!location) {
      showWarning(
        'Location Not Available', 
        'Location permission was denied. Step-in will proceed with limited location data. You can enable location in settings for better tracking.',
        () => {
          // Proceed with step-in using fallback location
          proceedWithStepIn();
        }
      );
      return;
    }

    proceedWithStepIn();
  };

  const proceedWithStepIn = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      // Use the URI directly from react-native-image-picker (already reliable)
      const imageUri = capturedImage;
      console.log('Uploading image URI:', imageUri);
      
      const fileName = 'step-in-photo.jpg';
      formData.append('employeeId', user?._id || '');
      formData.append('stepInImage', {
        uri: imageUri,
        type: 'image/jpeg',
        name: fileName,
      } as any);
      
      // Use location data if available, otherwise use fallback
      if (location) {
        formData.append('latitude', location.latitude.toString());
        formData.append('longitude', location.longitude.toString());
        formData.append('address', location.address || 'Auto-detected location');
        if (location.accuracy) {
          formData.append('accuracy', location.accuracy.toString());
        }
        if (location.timestamp) {
          formData.append('timestamp', location.timestamp.toString());
        }
      } else {
        // Fallback location data when permission is denied
        formData.append('latitude', '0.0');
        formData.append('longitude', '0.0');
        formData.append('address', 'Location permission denied - Step-in from mobile app');
        formData.append('note', 'Step in from mobile app - Location permission denied');
      }
      
      formData.append('note', 'Step in from mobile app');
      formData.append('shift', 'morning');
      formData.append('status', 'present');

      const response = await api.post(getEndpointUrl('STEP_IN'), formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        showSuccess('Clock In Successful', 'You have successfully clocked in for your shift!', () => {
          router.back();
        });
      } else {
        showError('Clock In Failed', response.data.message || 'Failed to clock in. Please try again.');
      }
    } catch (error: any) {
      
      let errorMessage = 'Failed to clock in. Please try again.';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 400) {
        errorMessage = 'You have already clocked in today. Please clock out first before clocking in again.';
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
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      showError('Clock In Failed', errorMessage);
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
          <Text style={styles.title}>Clock In</Text>
          <Text style={styles.subtitle}>Start your shift</Text>
        </View>
        <View style={styles.placeholder} />
      </View>
      
      {capturedImage ? (
        <Card style={styles.imageCard}>
          <Image source={{ uri: capturedImage }} style={styles.capturedImage} />
          <View style={styles.imageControls}>
            <Button
              title="Retake"
              onPress={() => setCapturedImage(null)}
              variant="secondary"
              size="small"
              icon={<Ionicons name="refresh" size={16} color={Colors.primary[600]} />}
              style={styles.controlButton}
            />
            <Button
              title={location ? "Confirm & Clock In" : "Clock In (No Location)"}
              onPress={handleStepIn}
              variant="orange"
              size="small"
              loading={loading}
              disabled={loading}
              icon={<Ionicons name="checkmark" size={16} color={Colors.white} />}
              style={styles.confirmButton}
            />
          </View>
        </Card>
      ) : (
        <Card style={styles.captureCard}>
          <View style={styles.captureContainer}>
            <View style={styles.instructionContainer}>
              <Ionicons name="camera-outline" size={48} color={Colors.primary[600]} />
              <Text style={styles.instructionText}>
                Take a photo to clock in for your shift
              </Text>
              <Text style={styles.instructionSubtext}>
                Make sure your face is clearly visible in the photo
              </Text>
            </View>
            <View style={styles.captureButtons}>
              <Button
                title="Camera"
                onPress={handleCameraCapture}
                variant="primary"
                icon={<Ionicons name="camera" size={20} color={Colors.white} />}
                style={styles.captureButton}
              />
              <Button
                title="Gallery"
                onPress={handleImageLibrary}
                variant="secondary"
                icon={<Ionicons name="images-outline" size={20} color={Colors.primary[600]} />}
                style={styles.captureButton}
              />
            </View>
          </View>
        </Card>
      )}

      <Card style={styles.locationCard}>
        <View style={styles.locationHeader}>
          <Text style={styles.locationLabel}>Location Status</Text>
          <TouchableOpacity 
            style={styles.refreshButton}
            onPress={() => {
              setLocationLoading(true);
              getLocation();
            }}
          >
            <Ionicons name="refresh" size={16} color={Colors.primary[600]} />
          </TouchableOpacity>
        </View>
        <Text style={styles.locationText}>
          {locationLoading ? 'Getting location...' : 
           location ? (
             location.address ? 
               location.address : 
               `Coordinates: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`
           ) : 
           'Location permission denied - Step-in will still work'}
        </Text>
        {location && location.accuracy && (
          <Text style={styles.locationAccuracy}>
            Accuracy: ±{Math.round(location.accuracy)}m
          </Text>
        )}
        {!location && !locationLoading && (
          <Button
            title="Retry Location"
            onPress={() => {
              setLocationLoading(true);
              getLocation();
            }}
            variant="secondary"
            size="small"
            style={styles.retryLocationButton}
          />
        )}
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
  imageCard: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  capturedImage: {
    width: width - 80,
    height: 300,
    borderRadius: 20,
    marginBottom: Spacing['2xl'],
    ...Shadows.floating,
  },
  imageControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    gap: Spacing.lg,
  },
  controlButton: {
    flex: 1,
  },
  confirmButton: {
    flex: 1,
  },
  controlIcon: {
    fontSize: 18,
  },
  captureCard: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing.lg,
  },
  captureContainer: {
    alignItems: 'center',
  },
  instructionContainer: {
    alignItems: 'center',
    marginBottom: Spacing['3xl'],
  },
  instructionIcon: {
    fontSize: 60,
    marginBottom: Spacing['2xl'],
  },
  instructionText: {
    ...Typography.h5,
    color: Colors.security[800],
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  instructionSubtext: {
    ...Typography.body2,
    color: Colors.secondary[600],
    textAlign: 'center',
  },
  captureButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: Spacing.lg,
  },
  captureButton: {
    flex: 1,
  },
  captureIcon: {
    fontSize: 20,
  },
  locationCard: {
    marginHorizontal: Spacing['2xl'],
    marginBottom: Spacing['4xl'],
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  locationLabel: {
    ...Typography.h6,
    color: Colors.security[800],
  },
  refreshButton: {
    padding: Spacing.xs,
  },
  refreshButtonText: {
    fontSize: 18,
    color: Colors.primary[600],
  },
  locationText: {
    ...Typography.body2,
    color: Colors.secondary[600],
    marginBottom: Spacing.sm,
  },
  locationAccuracy: {
    ...Typography.caption,
    color: Colors.secondary[500],
    fontStyle: 'italic',
  },
  retryLocationButton: {
    alignSelf: 'flex-start',
  },
});

export default StepInScreen;
