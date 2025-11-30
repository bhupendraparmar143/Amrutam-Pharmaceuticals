import React, { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null); // 'doctor' or 'consumer'

  const login = async (userData, type) => {
    setUser(userData);
    setUserType(type);
    setIsAuthenticated(true);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
    await AsyncStorage.setItem('userType', type);
  };

  const logout = async () => {
    setUser(null);
    setUserType(null);
    setIsAuthenticated(false);
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('userType');
  };

  const value = {
    user,
    isAuthenticated,
    userType,
    login,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

