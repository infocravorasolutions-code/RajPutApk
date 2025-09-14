import * as Location from 'expo-location';

export interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
  accuracy?: number;
  timestamp?: number;
}

export const getSimpleLocation = async (): Promise<LocationData | null> => {
  try {
    console.log('SimpleLocation: Starting basic location request...');
    
    // Check if location services are enabled
    const isLocationEnabled = await Location.hasServicesEnabledAsync();
    if (!isLocationEnabled) {
      console.log('SimpleLocation: Location services disabled');
      return null;
    }

    // Check permission
    const { status } = await Location.getForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('SimpleLocation: Permission not granted, requesting...');
      const { status: newStatus } = await Location.requestForegroundPermissionsAsync();
      if (newStatus !== 'granted') {
        console.log('SimpleLocation: Permission denied');
        return null;
      }
    }

    console.log('SimpleLocation: Getting position with minimal options...');
    
    // Use the simplest possible location request
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Lowest, // Use lowest accuracy for fastest response
      timeout: 5000, // Short timeout
      maximumAge: 600000, // Accept very old locations (10 minutes)
    });

    if (!location || !location.coords) {
      console.log('SimpleLocation: No location data returned');
      return null;
    }

    console.log('SimpleLocation: Success:', {
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      accuracy: location.coords.accuracy
    });

    // Get address using reverse geocoding
    let address = 'Location captured (simple mode)';
    try {
      console.log('SimpleLocation: Getting address via reverse geocoding...');
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      
      if (reverseGeocode && reverseGeocode.length > 0) {
        const addr = reverseGeocode[0];
        // Build a readable address
        const addressParts = [
          addr.street,
          addr.district,
          addr.city,
          addr.region,
          addr.country
        ].filter(Boolean);
        
        if (addressParts.length > 0) {
          address = addressParts.join(', ');
          console.log('SimpleLocation: Address found:', address);
        }
      }
    } catch (geocodeError) {
      console.log('SimpleLocation: Reverse geocoding failed, using fallback');
    }

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      accuracy: location.coords.accuracy,
      timestamp: location.timestamp,
      address: address
    };
  } catch (error: any) {
    console.error('SimpleLocation: Error:', error.message);
    return null;
  }
};

export const getLocationWithFallback = async (): Promise<LocationData | null> => {
  try {
    // First try expo-location
    console.log('LocationFallback: Trying expo-location...');
    const location = await getSimpleLocation();
    if (location) {
      return location;
    }

    // If expo-location fails, try the other geolocation library
    console.log('LocationFallback: Trying react-native-community geolocation...');
    const Geolocation = require('@react-native-community/geolocation');
    
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        console.log('LocationFallback: Timeout, returning null');
        resolve(null);
      }, 8000);

      Geolocation.getCurrentPosition(
        async (position: any) => {
          clearTimeout(timeout);
          console.log('LocationFallback: Community geolocation success:', position);
          
          // Get address using reverse geocoding
          let address = 'Location captured (fallback mode)';
          try {
            console.log('LocationFallback: Getting address via reverse geocoding...');
            const reverseGeocode = await Location.reverseGeocodeAsync({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
            
            if (reverseGeocode && reverseGeocode.length > 0) {
              const addr = reverseGeocode[0];
              const addressParts = [
                addr.street,
                addr.district,
                addr.city,
                addr.region,
                addr.country
              ].filter(Boolean);
              
              if (addressParts.length > 0) {
                address = addressParts.join(', ');
                console.log('LocationFallback: Address found:', address);
              }
            }
          } catch (geocodeError) {
            console.log('LocationFallback: Reverse geocoding failed, using fallback');
          }
          
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
            address: address
          });
        },
        (error: any) => {
          clearTimeout(timeout);
          console.error('LocationFallback: Community geolocation error:', error);
          resolve(null);
        },
        {
          enableHighAccuracy: false, // Use network location
          timeout: 6000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  } catch (error: any) {
    console.error('LocationFallback: All methods failed:', error);
    return null;
  }
};
