import * as Location from 'expo-location';
import { Alert } from 'react-native';

export interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
  accuracy?: number;
  timestamp?: number;
}

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    // First check if location services are enabled
    const isLocationEnabled = await Location.hasServicesEnabledAsync();
    if (!isLocationEnabled) {
      Alert.alert(
        'Location Services Disabled',
        'Location services are disabled on your device. Please enable them in your device settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Location.openSettingsAsync() }
        ]
      );
      return false;
    }

    // Check current permission status first
    const { status: currentStatus } = await Location.getForegroundPermissionsAsync();
    
    if (currentStatus === 'granted') {
      return true;
    }

    // Request permission if not granted
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Location Permission Required',
        'Location permission is required for accurate attendance tracking. Please allow location access in your device settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Location.openSettingsAsync() }
        ]
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
};

export const checkLocationPermissionStatus = async (): Promise<{ granted: boolean; canAskAgain: boolean; servicesEnabled: boolean }> => {
  try {
    const servicesEnabled = await Location.hasServicesEnabledAsync();
    const { status, canAskAgain } = await Location.getForegroundPermissionsAsync();
    
    return {
      granted: status === 'granted',
      canAskAgain,
      servicesEnabled
    };
  } catch (error) {
    console.error('Error checking location permission status:', error);
    return {
      granted: false,
      canAskAgain: false,
      servicesEnabled: false
    };
  }
};

export const getCurrentLocation = async (): Promise<LocationData> => {
  try {
    console.log('Starting location request...');
    
    // First check if location services are enabled
    const isLocationEnabled = await Location.hasServicesEnabledAsync();
    console.log('Location services enabled:', isLocationEnabled);
    
    if (!isLocationEnabled) {
      throw new Error('Location services are disabled. Please enable location services in your device settings.');
    }

    // Check current permission status
    const { status: currentStatus } = await Location.getForegroundPermissionsAsync();
    console.log('Current location permission status:', currentStatus);

    let finalStatus = currentStatus;
    
    // Request permission if not already granted
    if (currentStatus !== 'granted') {
      const { status: requestStatus } = await Location.requestForegroundPermissionsAsync();
      finalStatus = requestStatus;
      console.log('Requested location permission status:', requestStatus);
    }

    if (finalStatus !== 'granted') {
      throw new Error('Location permission not granted');
    }

    console.log('Getting current position...');

    // Try multiple location retrieval strategies with more aggressive fallbacks
    let location;
    const strategies = [
      { 
        name: 'High Accuracy', 
        accuracy: Location.Accuracy.High, 
        timeout: 12000, 
        maximumAge: 30000 
      },
      { 
        name: 'Balanced', 
        accuracy: Location.Accuracy.Balanced, 
        timeout: 8000, 
        maximumAge: 60000 
      },
      { 
        name: 'Low Accuracy', 
        accuracy: Location.Accuracy.Low, 
        timeout: 5000, 
        maximumAge: 120000 
      },
      { 
        name: 'Lowest (Network)', 
        accuracy: Location.Accuracy.Lowest, 
        timeout: 3000, 
        maximumAge: 300000 
      }
    ];
    
    for (const strategy of strategies) {
      try {
        console.log(`Trying ${strategy.name} location...`);
        location = await Location.getCurrentPositionAsync({
          accuracy: strategy.accuracy,
          timeout: strategy.timeout,
          maximumAge: strategy.maximumAge,
        });
        
        if (location && location.coords) {
          console.log(`${strategy.name} location successful:`, {
            lat: location.coords.latitude,
            lng: location.coords.longitude,
            accuracy: location.coords.accuracy
          });
          break; // Success, exit the loop
        }
      } catch (strategyError: any) {
        console.warn(`${strategy.name} failed:`, strategyError.message);
        // Continue to next strategy
      }
    }

    if (!location || !location.coords) {
      throw new Error('Unable to get location coordinates with any accuracy setting');
    }

    const locationData: LocationData = {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      accuracy: location.coords.accuracy,
      timestamp: location.timestamp,
    };

    // Try to get reverse geocoded address with error handling
    try {
      console.log('Attempting reverse geocoding...');
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (reverseGeocode && reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        const addressParts = [
          address.street,
          address.district,
          address.city,
          address.region,
          address.country,
          address.postalCode
        ].filter(Boolean);
        
        if (addressParts.length > 0) {
          locationData.address = addressParts.join(', ');
          console.log('Reverse geocoding successful:', locationData.address);
        }
      }
    } catch (geocodeError) {
      console.warn('Reverse geocoding failed:', geocodeError);
      // Continue without address if geocoding fails
    }

    return locationData;
  } catch (error: any) {
    console.error('Error getting location:', error);
    
    // Provide more specific error messages based on error type
    if (error.message?.includes('Location services are disabled') || error.code === 'E_LOCATION_SERVICES_DISABLED') {
      throw new Error('Location services are disabled. Please enable location services in your device settings.');
    } else if (error.message?.includes('permission') || error.code === 'E_LOCATION_UNAUTHORIZED') {
      throw new Error('Location permission denied. Please grant location permission in your device settings.');
    } else if (error.message?.includes('timeout') || error.code === 'E_LOCATION_TIMEOUT') {
      throw new Error('Location request timed out. Please try again or move to an area with better GPS signal.');
    } else if (error.code === 'E_LOCATION_UNAVAILABLE') {
      throw new Error('Location is temporarily unavailable. Please try again in a moment.');
    } else {
      throw new Error(`Unable to get your current location: ${error.message || 'Unknown error'}. Please check your location settings and try again.`);
    }
  }
};
