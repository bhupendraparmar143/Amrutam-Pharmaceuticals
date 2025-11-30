import { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const defaultContextValue = {
  user: null,
  isAuthenticated: false,
  userType: null,
  login: async () => {},
  logout: async () => {},
};

const AppContext = createContext(defaultContextValue);

export const useApp = () => {
  const context = useContext(AppContext);
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);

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
