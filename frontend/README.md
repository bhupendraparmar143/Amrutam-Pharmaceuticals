# Amrutam Pharmaceuticals - Frontend (React Native Expo)

React Native mobile application built with Expo for Amrutam Pharmaceuticals.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)
- Android Studio / Xcode (for emulator/simulator)

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Zego Cloud SDK**
   
   Edit `src/config/zegoConfig.js` and add your Zego credentials:
   ```javascript
   export const ZEGO_CONFIG = {
     appID: YOUR_APP_ID,      // Your Zego AppID
     appSign: 'YOUR_APP_SIGN' // Your Zego AppSign
   };
   ```

   To get credentials:
   - Sign up at https://www.zegocloud.com
   - Create a project
   - Get AppID and AppSign from console

3. **Start Development Server**
   ```bash
   npm start
   ```

## Running the App

### On Physical Device

1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Run `npm start`
3. Scan QR code with Expo Go app

### On Android Emulator

```bash
npm run android
```

### On iOS Simulator (Mac only)

```bash
npm run ios
```

### On Web Browser

```bash
npm run web
```

## Project Structure

```
frontend/
├── App.js                      # Main app entry point
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── babel.config.js            # Babel configuration
└── src/
    ├── config/
    │   └── zegoConfig.js      # Zego Cloud SDK configuration
    ├── context/
    │   └── AppContext.js      # Global state management
    ├── navigation/
    │   └── AppNavigator.js    # Navigation setup
    └── screens/
        ├── auth/
        │   └── LoginScreen.js
        ├── doctor/
        │   ├── DoctorHomeScreen.js
        │   └── DoctorCallScreen.js
        └── consumer/
            ├── ConsumerHomeScreen.js
            └── ConsumerCallScreen.js
```

## Features

- **Authentication**: Login screen with form validation
- **Doctor Interface**: 
  - View pending calls
  - Start video calls
  - Call statistics
- **Consumer Interface**:
  - Browse available doctors
  - Request video calls
  - Quick actions
- **Video Calling**: 
  - One-to-one video calls
  - Mute/unmute microphone
  - Enable/disable camera
  - End call functionality

## Configuration

### Zego Cloud SDK

The app uses Zego Cloud SDK for video calling. Configure it in `src/config/zegoConfig.js`:

```javascript
export const ZEGO_CONFIG = {
  appID: 1234567890,           // Your Zego AppID (number)
  appSign: 'your_app_sign_here' // Your Zego AppSign (string)
};
```

### Backend API URL

If your backend is running on a different URL, update the API calls in the screens. Currently, the app uses dummy data, but you can integrate with the backend API.

## Dependencies

- **expo**: Expo framework
- **react-native**: React Native core
- **@react-navigation/native**: Navigation library
- **zego-express-engine-reactnative**: Zego Cloud SDK
- **@react-native-async-storage/async-storage**: Local storage
- **axios**: HTTP client (for API calls)

## Development

### Clear Cache

If you encounter issues, clear Expo cache:

```bash
expo start -c
```

### Reinstall Dependencies

```bash
rm -rf node_modules
npm install
```

## Building for Production

### Android APK

```bash
expo build:android
```

### iOS IPA

```bash
expo build:ios
```

## Troubleshooting

### Zego SDK Issues

- Verify AppID and AppSign are correct
- Check device permissions (camera, microphone)
- Ensure stable internet connection
- Check Zego console for any errors

### Navigation Issues

- Ensure all screen components are properly exported
- Check screen names in navigation config
- Verify React Navigation dependencies

### Build Errors

- Clear Expo cache: `expo start -c`
- Update Expo SDK if needed
- Check for dependency conflicts

## Testing

### Test Accounts

**Doctor:**
- Email: `doctor@amrutam.com`
- Password: `doctor123`

**Consumer:**
- Email: `consumer@amrutam.com`
- Password: `consumer123`

### Testing Video Calls

1. Login as Doctor on Device A
2. Login as Consumer on Device B
3. Consumer requests call from doctor
4. Doctor starts call
5. Both should see video feed

## Notes

- App uses Context API for state management
- Form validation implemented on login screen
- Dummy data used for demonstration
- In production, integrate with backend API
- Zego AppSign optional for testing, required for production

