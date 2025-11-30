# Quick Setup Guide - Amrutam Pharmaceuticals App

## Step-by-Step Installation

### 1. Backend Setup (5 minutes)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create environment file
copy env.example .env
# On Mac/Linux: cp env.example .env

# Edit .env file and add your Zego credentials
# (Get them from https://console.zegocloud.com)

# Start the server
npm start
# Server runs on http://localhost:3000
```

### 2. Frontend Setup (5 minutes)

```bash
# Open a NEW terminal window
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Configure Zego SDK
# Edit src/config/zegoConfig.js
# Add your Zego AppID and AppSign

# Start Expo
npm start
```

### 3. Get Zego Cloud Credentials

1. Go to https://www.zegocloud.com
2. Sign up for a free account
3. Create a new project
4. Get your **AppID** and **AppSign** from the console
5. Add them to:
   - `backend/.env` (ZEGO_APP_ID and ZEGO_APP_SIGN)
   - `frontend/src/config/zegoConfig.js` (appID and appSign)

### 4. Run the App

**Option A: On Physical Device**
1. Install **Expo Go** app on your phone
2. Scan QR code from terminal
3. App opens on your device

**Option B: On Emulator**
- Android: `npm run android` (requires Android Studio)
- iOS: `npm run ios` (requires Xcode, Mac only)

### 5. Test Login

**Doctor Account:**
- Email: `doctor@amrutam.com`
- Password: `doctor123`

**Consumer Account:**
- Email: `consumer@amrutam.com`
- Password: `consumer123`

## Troubleshooting

### Backend won't start
- Check if port 3000 is available
- Verify Node.js is installed: `node --version`
- Try: `npm install` again

### Frontend won't start
- Clear cache: `expo start -c`
- Delete `node_modules` and reinstall
- Check Expo CLI: `npm install -g expo-cli`

### Zego SDK not working
- Verify AppID and AppSign are correct
- Check device permissions (camera, microphone)
- Ensure stable internet connection
- Review Zego console for errors

### Can't connect to backend
- Ensure backend is running on port 3000
- Check API URL in `frontend/src/services/api.js`
- Verify CORS settings in backend

## Project Structure

```
Amrutam Pharmaceuticals/
├── backend/              # Node.js/Express API
│   ├── server.js        # Main server file
│   ├── package.json     # Backend dependencies
│   └── .env            # Environment variables
│
├── frontend/            # React Native Expo app
│   ├── App.js          # App entry point
│   ├── src/
│   │   ├── screens/    # All app screens
│   │   ├── navigation/ # Navigation setup
│   │   ├── context/    # State management
│   │   └── config/     # Configuration files
│   └── package.json    # Frontend dependencies
│
└── README.md           # Full documentation
```

## Next Steps

1. ✅ Install dependencies (backend & frontend)
2. ✅ Configure Zego credentials
3. ✅ Start backend server
4. ✅ Start frontend app
5. ✅ Test login functionality
6. ✅ Test video calling (requires 2 devices)

## Important Notes

- Backend must be running before testing API calls
- Video calls require 2 devices (or 2 emulators)
- Zego credentials are required for video calling
- App uses dummy data for demonstration
- For production, implement proper database and authentication

## Need Help?

- Check main README.md for detailed documentation
- Review frontend/README.md for frontend-specific info
- Review backend/README.md for backend-specific info
- Zego Documentation: https://docs.zegocloud.com

