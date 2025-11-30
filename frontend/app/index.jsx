import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from '../src/screens/auth/LoginScreen.jsx';

export default function Index() {
  const { isAuthenticated, userType, login } = useApp();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const user = await AsyncStorage.getItem('user');
      const type = await AsyncStorage.getItem('userType');
      if (user && type) {
        login(JSON.parse(user), type);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    }
  };

  if (isAuthenticated) {
    if (userType === 'doctor') {
      return <Redirect href="/(doctor)" />;
    } else {
      return <Redirect href="/(consumer)" />;
    }
  }

  return <LoginScreen />;
}
