import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { loginWithDummyJson } from '../services/api';
import storageKeys from '../constants/storageKeys';

const AuthContext = createContext(null);

function buildLocalUser(values) {
  return {
    id: Date.now(),
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(values.name.trim())}&background=2563EB&color=fff`,
  };
}

function buildRemoteUser(data, email) {
  const fullName = [data.firstName, data.lastName].filter(Boolean).join(' ').trim();

  return {
    id: data.id,
    name: fullName || data.username || email.trim(),
    email: data.email || email.trim().toLowerCase(),
    avatar: data.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || data.username || 'User')}&background=2563EB&color=fff`,
    token: data.accessToken || data.token,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isBooting, setIsBooting] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const [sessionValue, userValue] = await Promise.all([
          AsyncStorage.getItem(storageKeys.authSession),
          AsyncStorage.getItem(storageKeys.user),
        ]);

        if (isMounted && sessionValue === 'active' && userValue) {
          setUser(JSON.parse(userValue));
        }
      } catch (error) {
        await AsyncStorage.multiRemove([storageKeys.authSession, storageKeys.user]);
      } finally {
        if (isMounted) {
          setIsBooting(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistSession = useCallback(async (nextUser) => {
    setUser(nextUser);
    await AsyncStorage.multiSet([
      [storageKeys.authSession, 'active'],
      [storageKeys.user, JSON.stringify(nextUser)],
    ]);
  }, []);

  const readRegisteredUsers = useCallback(async () => {
    const value = await AsyncStorage.getItem(storageKeys.registeredUsers);
    return value ? JSON.parse(value) : [];
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      setIsSubmitting(true);

      try {
        const registeredUsers = await readRegisteredUsers();
        const localUser = registeredUsers.find(
          (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
        );

        if (localUser) {
          const sessionUser = {
            id: localUser.id,
            name: localUser.name,
            email: localUser.email,
            avatar: localUser.avatar,
          };
          await persistSession(sessionUser);
          return sessionUser;
        }

        const remoteUser = await loginWithDummyJson(email.trim(), password);
        const sessionUser = buildRemoteUser(remoteUser, email);
        await persistSession(sessionUser);
        return sessionUser;
      } finally {
        setIsSubmitting(false);
      }
    },
    [persistSession, readRegisteredUsers],
  );

  const register = useCallback(
    async (values) => {
      setIsSubmitting(true);

      try {
        const registeredUsers = await readRegisteredUsers();
        const email = values.email.trim().toLowerCase();
        const emailExists = registeredUsers.some((item) => item.email.toLowerCase() === email);

        if (emailExists) {
          throw new Error('Email sudah terdaftar.');
        }

        const newUser = {
          ...buildLocalUser(values),
          password: values.password,
        };

        await AsyncStorage.setItem(storageKeys.registeredUsers, JSON.stringify([...registeredUsers, newUser]));

        const sessionUser = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          avatar: newUser.avatar,
        };

        await persistSession(sessionUser);
        return sessionUser;
      } finally {
        setIsSubmitting(false);
      }
    },
    [persistSession, readRegisteredUsers],
  );

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.multiRemove([storageKeys.authSession, storageKeys.user]);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isBooting,
      isSubmitting,
      login,
      register,
      logout,
    }),
    [isBooting, isSubmitting, login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }

  return context;
}
