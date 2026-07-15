import React from 'react';

import AppTabs from './AppTabs';
import AuthNavigator from './AuthNavigator';
import SplashScreen from '../screens/SplashScreen';
import { useAuth } from '../context/AuthContext';

export default function RootNavigator() {
  const { isBooting, isAuthenticated } = useAuth();

  if (isBooting) {
    return <SplashScreen />;
  }

  return isAuthenticated ? <AppTabs /> : <AuthNavigator />;
}
