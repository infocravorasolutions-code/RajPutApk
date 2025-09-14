import { Alert, PermissionsAndroid, Platform } from 'react-native';

export const requestAllPermissions = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    return true; // iOS handles permissions differently
  }

  try {
    console.log('PermissionUtils: Requesting all Android permissions...');
    
    const permissions = [
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    ];

    const granted = await PermissionsAndroid.requestMultiple(permissions);

    // Check if all permissions are granted
    const allGranted = Object.values(granted).every(
      (permission) => permission === PermissionsAndroid.RESULTS.GRANTED
    );

    console.log('PermissionUtils: Permission results:', granted);
    console.log('PermissionUtils: All permissions granted:', allGranted);

    if (!allGranted) {
      Alert.alert(
        'Permissions Required',
        'This app requires camera and location permissions to function properly. Please grant all permissions for the best experience.',
        [
          {
            text: 'Open Settings',
            onPress: () => {
              // Note: This would need linking to open settings
              console.log('Opening settings...');
            }
          },
          { text: 'Continue Anyway', style: 'cancel' }
        ]
      );
    }

    return allGranted;
  } catch (error) {
    console.error('PermissionUtils: Error requesting permissions:', error);
    return false;
  }
};

export const checkPermissionStatus = async (): Promise<{
  camera: boolean;
  location: boolean;
  storage: boolean;
}> => {
  if (Platform.OS !== 'android') {
    return { camera: true, location: true, storage: true };
  }

  try {
    const cameraGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
    const locationGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
    const storageGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);

    return {
      camera: cameraGranted,
      location: locationGranted,
      storage: storageGranted,
    };
  } catch (error) {
    console.error('PermissionUtils: Error checking permissions:', error);
    return { camera: false, location: false, storage: false };
  }
};
