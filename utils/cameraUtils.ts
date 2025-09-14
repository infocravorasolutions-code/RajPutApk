import * as FileSystem from 'expo-file-system';
import { PermissionsAndroid, Platform } from 'react-native';
import { launchCamera, launchImageLibrary, MediaType, ImagePickerResponse, ImagePickerOptions } from 'react-native-image-picker';

export const openCamera = async (): Promise<{ uri: string }> => {
  try {
    console.log('Camera: Launching using react-native-image-picker...');

    // Request camera permission for Android
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to camera to take attendance photos',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        throw new Error('Camera permission denied');
      }
    }

    const options: ImagePickerOptions = {
      mediaType: 'photo' as MediaType,
      includeBase64: true,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
    };

    return new Promise((resolve, reject) => {
      launchCamera(options, (response: ImagePickerResponse) => {
        if (response.didCancel) {
          reject(new Error('Camera cancelled'));
          return;
        }
        if (response.errorMessage) {
          reject(new Error(response.errorMessage));
          return;
        }
        if (!response.assets || response.assets.length === 0) {
          reject(new Error('No image captured'));
          return;
        }

        const asset = response.assets[0];
        if (asset.uri) {
          console.log('Camera captured:', asset.uri);
          resolve({ uri: asset.uri });
        } else {
          reject(new Error('Invalid image URI'));
        }
      });
    });
    
  } catch (error: any) {
    console.error('Camera error:', error);
    throw error;
  }
};

export const openImageLibrary = async (): Promise<{ uri: string }> => {
  try {
    console.log('Gallery: Launching using react-native-image-picker...');

    // Request storage permission for Android < 13
    if (Platform.OS === 'android' && Platform.Version < 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'Gallery Permission',
          message: 'This app needs access to gallery to select attendance photos',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        throw new Error('Gallery permission denied');
      }
    }

    const options: ImagePickerOptions = {
      mediaType: 'photo' as MediaType,
      includeBase64: true,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
    };

    return new Promise((resolve, reject) => {
      launchImageLibrary(options, (response: ImagePickerResponse) => {
        if (response.didCancel) {
          reject(new Error('Gallery selection cancelled'));
          return;
        }
        if (response.errorMessage) {
          reject(new Error(response.errorMessage));
          return;
        }
        if (!response.assets || response.assets.length === 0) {
          reject(new Error('No image selected'));
          return;
        }

        const asset = response.assets[0];
        if (asset.uri) {
          console.log('Gallery selected:', asset.uri);
          resolve({ uri: asset.uri });
        } else {
          reject(new Error('Invalid image URI'));
        }
      });
    });
    
  } catch (error: any) {
    console.error('Gallery error:', error);
    throw error;
  }
};
