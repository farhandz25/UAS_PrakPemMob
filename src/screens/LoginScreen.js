import React, { useCallback, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import colors from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm } from '../utils/validators';

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { login, isSubmitting } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const updateValue = useCallback((field, value) => {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: '' }));
  }, []);

  const handleLogin = useCallback(async () => {
    const validationErrors = validateLoginForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await login(values);
      Alert.alert('Login Berhasil', 'Selamat datang di KampusMarket.');
    } catch (error) {
      Alert.alert('Login Gagal', error.message || 'Email atau password tidak valid.');
    }
  }, [login, values]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardView}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 28, paddingBottom: insets.bottom + 28 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandWrap}>
          <View style={styles.logo}>
            <Ionicons name="storefront" size={38} color={colors.surface} />
          </View>
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>Masuk untuk mulai jual beli barang mahasiswa.</Text>
        </View>

        <View style={styles.form}>
          <AppInput
            label="Email atau username"
            value={values.email}
            onChangeText={(text) => updateValue('email', text)}
            placeholder="contoh: emilys"
            error={errors.email}
            textContentType="username"
          />
          <AppInput
            label="Password"
            value={values.password}
            onChangeText={(text) => updateValue('password', text)}
            placeholder="Masukkan password"
            error={errors.password}
            secureTextEntry
            textContentType="password"
          />
          <AppButton title="Login" onPress={handleLogin} loading={isSubmitting} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Belum punya akun?</Text>
          <AppButton
            title="Daftar"
            variant="outline"
            onPress={() => navigation.navigate('Register')}
            style={styles.registerButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  brandWrap: {
    alignItems: 'center',
    marginBottom: 34,
  },
  logo: {
    width: 82,
    height: 82,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  form: {
    gap: 16,
  },
  footer: {
    marginTop: 28,
    alignItems: 'center',
    gap: 12,
  },
  footerText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  registerButton: {
    alignSelf: 'stretch',
  },
});
