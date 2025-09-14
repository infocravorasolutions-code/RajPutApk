import * as Location from 'expo-location';

export interface LocationDebugInfo {
  hasLocationServices: boolean;
  permissionStatus: string;
  canAskAgain: boolean;
  granted: boolean;
  deviceSupportsLocation: boolean;
  providerStatus?: any;
}

export const getLocationDebugInfo = async (): Promise<LocationDebugInfo> => {
  try {
    console.log('=== LOCATION DEBUG INFO ===');
    
    // Check if location services are enabled
    const hasLocationServices = await Location.hasServicesEnabledAsync();
    console.log('Location services enabled:', hasLocationServices);
    
    // Get current permission status
    const permission = await Location.getForegroundPermissionsAsync();
    console.log('Permission status:', permission);
    
    // Check if the device supports location
    const deviceSupportsLocation = true; // Assume true for most modern devices
    
    const debugInfo: LocationDebugInfo = {
      hasLocationServices,
      permissionStatus: permission.status,
      canAskAgain: permission.canAskAgain,
      granted: permission.granted,
      deviceSupportsLocation,
    };
    
    console.log('=== DEBUG INFO ===', debugInfo);
    
    return debugInfo;
  } catch (error) {
    console.error('Error getting location debug info:', error);
    return {
      hasLocationServices: false,
      permissionStatus: 'unknown',
      canAskAgain: false,
      granted: false,
      deviceSupportsLocation: false,
    };
  }
};

export const requestLocationWithDebug = async (): Promise<{ success: boolean; location?: any; error?: string; debugInfo: LocationDebugInfo }> => {
  const debugInfo = await getLocationDebugInfo();
  
  if (!debugInfo.hasLocationServices) {
    return {
      success: false,
      error: 'Location services are disabled on this device. Please enable them in Settings > Location.',
      debugInfo
    };
  }
  
  if (!debugInfo.granted) {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return {
        success: false,
        error: 'Location permission was denied. Please allow location access in your device settings.',
        debugInfo: { ...debugInfo, permissionStatus: status }
      };
    }
  }
  
  try {
    // Try different accuracy levels
    const strategies = [
      { accuracy: Location.Accuracy.High, timeout: 15000, name: 'High Accuracy' },
      { accuracy: Location.Accuracy.Balanced, timeout: 10000, name: 'Balanced' },
      { accuracy: Location.Accuracy.Low, timeout: 8000, name: 'Low Accuracy' },
    ];
    
    for (const strategy of strategies) {
      try {
        console.log(`Trying ${strategy.name} location...`);
        const location = await Location.getCurrentPositionAsync({
          accuracy: strategy.accuracy,
          timeout: strategy.timeout,
          maximumAge: 60000,
        });
        
        console.log(`${strategy.name} location successful:`, {
          lat: location.coords.latitude,
          lng: location.coords.longitude,
          accuracy: location.coords.accuracy
        });
        
        return {
          success: true,
          location,
          debugInfo
        };
      } catch (strategyError) {
        console.warn(`${strategy.name} failed:`, strategyError);
        continue;
      }
    }
    
    return {
      success: false,
      error: 'Unable to get location with any accuracy setting. Please try again or move to an area with better GPS signal.',
      debugInfo
    };
    
  } catch (error: any) {
    console.error('Location request failed:', error);
    return {
      success: false,
      error: `Location error: ${error.message || 'Unknown error occurred'}`,
      debugInfo
    };
  }
};
