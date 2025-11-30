# Amrutam Pharmaceuticals - React Native Mobile App

A React Native Expo application for Amrutam Pharmaceuticals with video calling functionality using Zego Cloud SDK. The app supports both Doctor and Consumer interfaces.

## Project Structure

```
Amrutam Pharmaceuticals/
├── frontend/          # React Native Expo app
├── backend/           # Node.js/Express API server
└── README.md          # This file
```

## Features

- **Dual User Interface**: Separate interfaces for Doctors and Consumers
- **Video Calling**: Integrated Zego Cloud SDK for one-to-one video calls
- **State Management**: Context API for global state management
- **Form Validation**: Input validation on login and forms
- **Navigation**: React Navigation for seamless screen transitions
- **Backend API**: Express.js server with RESTful endpoints

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Zego Cloud Account** (for video calling - sign up at https://www.zegocloud.com)

## Quick Start

### 1. Clone or Navigate to Project

```bash
cd "Amrutam Pharmaceuticals"
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your Zego credentials
npm start
```

The backend will run on `http://localhost:3000`

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
# Configure Zego credentials in src/config/zegoConfig.js
npm start
```

### 4. Run on Device/Emulator

- **Android**: Press `a` in the Expo terminal or run `npm run android`
- **iOS**: Press `i` in the Expo terminal or run `npm run ios`
- **Web**: Press `w` in the Expo terminal or run `npm run web`

## Detailed Setup Instructions

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add:
   ```env
   PORT=3000
   ZEGO_APP_ID=your_zego_app_id
   ZEGO_APP_SIGN=your_zego_app_sign
   ```

3. **Start Server**
   ```bash
   npm start
   # For development with auto-reload:
   npm run dev
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure Zego Cloud SDK**
   
   Edit `frontend/src/config/zegoConfig.js`:
   ```javascript
   export const ZEGO_CONFIG = {
     appID: YOUR_ZEGO_APP_ID,  // Replace with your AppID
     appSign: 'YOUR_APP_SIGN',  // Replace with your AppSign
   };
   ```

3. **Get Zego Credentials**
   - Sign up at https://www.zegocloud.com
   - Create a new project
   - Get your AppID and AppSign from the console
   - Add them to the config file

4. **Start Expo**
   ```bash
   npm start
   ```

## Zego Cloud SDK Setup

1. **Create Account**: Visit https://www.zegocloud.com and sign up
2. **Create Project**: Create a new project in the console
3. **Get Credentials**: 
   - AppID: Found in project settings
   - AppSign: Generate from project settings (optional for testing)
4. **Configure**: Add credentials to both backend `.env` and frontend `zegoConfig.js`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Doctor Endpoints
- `GET /api/doctor/appointments` - Get doctor appointments
- `GET /api/doctor/pending-calls` - Get pending calls
- `POST /api/doctor/start-call` - Start a call

### Consumer Endpoints
- `GET /api/consumer/doctors` - Get available doctors
- `POST /api/consumer/request-call` - Request a call

### Zego Endpoints
- `POST /api/zego/token` - Generate Zego token

### Call Management
- `GET /api/calls/history` - Get call history
- `POST /api/calls/end` - End a call

## Default Login Credentials

### Doctor
- Email: `doctor@amrutam.com`
- Password: `doctor123`

### Consumer
- Email: `consumer@amrutam.com`
- Password: `consumer123`

## Project Architecture

### Frontend Structure
```
frontend/
├── App.js                 # Main app entry
├── src/
│   ├── config/           # Configuration files
│   ├── context/          # Context API (state management)
│   ├── navigation/       # Navigation setup
│   └── screens/          # Screen components
│       ├── auth/         # Authentication screens
│       ├── doctor/       # Doctor screens
│       └── consumer/     # Consumer screens
```

### Backend Structure
```
backend/
├── server.js              # Express server
├── package.json          # Dependencies
└── .env                  # Environment variables
```

## Technologies Used

### Frontend
- React Native
- Expo
- React Navigation
- Zego Express Engine React Native
- Context API
- AsyncStorage

### Backend
- Node.js
- Express.js
- CORS
- Body Parser
- dotenv

## Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

**Frontend:**
```bash
cd frontend
npm start  # Expo development server
```

### Building for Production

**Android:**
```bash
cd frontend
expo build:android
```

**iOS:**
```bash
cd frontend
expo build:ios
```

## Troubleshooting

### Common Issues

1. **Zego SDK Not Working**
   - Verify AppID and AppSign are correct
   - Check device permissions (camera, microphone)
   - Ensure network connectivity

2. **Backend Not Connecting**
   - Check if backend is running on port 3000
   - Verify CORS settings
   - Check API endpoint URLs in frontend

3. **Expo Build Errors**
   - Clear cache: `expo start -c`
   - Delete `node_modules` and reinstall
   - Check Expo SDK version compatibility

4. **Navigation Issues**
   - Ensure React Navigation dependencies are installed
   - Check screen names match navigation config

## Testing Video Calls

1. Login as Doctor on one device/emulator
2. Login as Consumer on another device/emulator
3. Consumer requests a call from a doctor
4. Doctor starts the call
5. Both users should see video feed

## Notes

- This is a demo/assignment project
- Dummy data is used for demonstration
- In production, implement proper authentication, database, and security measures
- Zego AppSign is optional for testing but required for production

## License

This project is created for internship assignment purposes.

## Support

For issues or questions:
- Check Zego Cloud documentation: https://docs.zegocloud.com
- React Native docs: https://reactnative.dev
- Expo docs: https://docs.expo.dev

