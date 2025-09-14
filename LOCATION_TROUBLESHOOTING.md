# Location Troubleshooting Guide

## 🚨 **Location Permission Issues**

If you're getting location errors even after approving permissions, try these solutions:

### **📱 Android Device:**

1. **Check Location Services:**
   - Go to Settings → Location
   - Make sure Location is turned ON
   - Set Location mode to "High accuracy" or "Device only"

2. **App-Specific Permissions:**
   - Go to Settings → Apps → Expo Go (or your app)
   - Tap Permissions → Location
   - Make sure it's set to "Allow all the time" or "Allow only while using the app"

3. **Clear App Data:**
   - Go to Settings → Apps → Expo Go
   - Tap Storage → Clear Data
   - Restart the app

### **🍎 iOS Device:**

1. **Check Location Services:**
   - Go to Settings → Privacy & Security → Location Services
   - Make sure Location Services is ON
   - Find your app and set to "While Using App" or "Always"

2. **Reset Location & Privacy:**
   - Go to Settings → General → Transfer or Reset iPhone
   - Tap Reset → Reset Location & Privacy
   - Restart your device

### **🔧 App-Specific Solutions:**

1. **Restart the App:**
   - Close the app completely
   - Reopen and try again

2. **Restart Development Server:**
   ```bash
   # Stop the current server (Ctrl+C)
   npm start -- --clear
   ```

3. **Test Location in Browser:**
   - Open the app in web browser
   - Check if location works there

### **🌐 Network Issues:**

1. **Check Internet Connection:**
   - Make sure you have stable internet
   - Try switching between WiFi and mobile data

2. **VPN Issues:**
   - If using VPN, try disabling it
   - Some VPNs block location services

### **📋 Manual Testing:**

1. **Test Location in Other Apps:**
   - Open Google Maps
   - Check if it can get your location
   - If not, the issue is device-level

2. **Check Device Settings:**
   - Make sure GPS/Location is enabled
   - Check if any power-saving modes are blocking location

### **🔄 App Features Added:**

The app now includes:
- **Retry Location Button** - Tap to try getting location again
- **Refresh Button** - 🔄 icon to refresh location
- **Better Error Messages** - More specific error descriptions
- **Graceful Fallbacks** - App continues working even if location fails

### **⚡ Quick Fixes:**

1. **Toggle Location Off/On:**
   - Turn off location services
   - Wait 10 seconds
   - Turn back on

2. **Restart Device:**
   - Sometimes a simple restart fixes location issues

3. **Update Expo Go:**
   - Make sure you're using the latest version of Expo Go

### **📞 If Still Not Working:**

1. **Check Console Logs:**
   - Look for specific error messages
   - Share the exact error with support

2. **Test on Different Device:**
   - Try on another phone/tablet
   - This helps identify if it's device-specific

3. **Use Web Version:**
   - Open in browser as fallback
   - Location usually works better in web browsers

## 🎯 **Expected Behavior:**

- **First Time:** App asks for location permission
- **Permission Granted:** Location should work immediately
- **Permission Denied:** App shows retry options
- **Location Unavailable:** App shows helpful error messages with retry buttons

The app is designed to work even without location, but location is required for attendance tracking.
