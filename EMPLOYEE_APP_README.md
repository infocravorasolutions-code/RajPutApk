# Rajput Security Employee App

A React Native employee attendance tracking app built with Expo.

## Features

- **Employee Authentication**: Secure login with email/employee code and password
- **Dashboard**: View attendance status, statistics, and employee information
- **Step In**: Clock in with photo capture and location tracking
- **Step Out**: Clock out with location confirmation
- **Real-time Status**: View current attendance status and shift information

## API Integration

The app connects to the Rajput Security Services API at `https://api.rajputsecurityservices.in/api` with the following endpoints:

- `POST /employee/login` - Employee authentication
- `GET /employee/dashboard` - Get dashboard data and attendance records
- `POST /attendence/step-in` - Clock in with photo and location
- `POST /attendence/step-out` - Clock out with location

## Permissions Required

### Android
- `CAMERA` - For capturing attendance photos
- `ACCESS_FINE_LOCATION` - For location tracking
- `ACCESS_COARSE_LOCATION` - For location tracking
- `READ_EXTERNAL_STORAGE` - For accessing photo library
- `WRITE_EXTERNAL_STORAGE` - For saving photos

### iOS
- `NSCameraUsageDescription` - Camera access for attendance photos
- `NSLocationWhenInUseUsageDescription` - Location access for attendance tracking
- `NSPhotoLibraryUsageDescription` - Photo library access

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on device/simulator:
```bash
npm run android  # For Android
npm run ios      # For iOS
```

## Project Structure

```
app/
├── index.tsx              # Initial routing
├── login.tsx              # Login screen
├── stepin.tsx             # Step in screen
├── stepout.tsx            # Step out screen
├── (tabs)/
│   ├── dashboard.tsx      # Main dashboard
│   └── _layout.tsx        # Tab navigation
└── _layout.tsx            # Root layout with auth

contexts/
└── AuthContext.tsx        # Authentication context and API config

utils/
├── cameraUtils.ts         # Camera and image picker utilities
└── locationUtils.ts       # Location permission and tracking

components/
└── AuthWrapper.tsx        # Authentication routing wrapper
```

## Key Components

### AuthContext
- Manages user authentication state
- Handles API requests with automatic token management
- Provides login/logout functionality

### Dashboard
- Displays current attendance status
- Shows attendance statistics
- Provides quick access to step in/out functionality

### Step In/Out
- Camera integration for photo capture
- Location tracking with permission handling
- Form data submission to API

## Usage

1. **Login**: Enter email/employee code and password
2. **Dashboard**: View current status and statistics
3. **Step In**: Take a photo and confirm location to clock in
4. **Step Out**: Confirm location to clock out

## Dependencies

- `@react-native-async-storage/async-storage` - Local storage
- `react-native-image-picker` - Camera and photo library access
- `expo-location` - Location services
- `expo-camera` - Camera functionality
- `expo-media-library` - Media library access
- `axios` - HTTP client for API requests

## Notes

- The app automatically handles authentication state and routing
- Location permissions are requested when needed
- Photos are captured with 0.8 quality for optimal file size
- All API requests include proper error handling and user feedback
