import React, { useCallback, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import colors from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { validateRegisterForm } from '../utils/validators';

export default function RegisterScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { register, isSubmitting } = useAuth();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const updateValue = useCallback((field, value) => {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: '' }));
  }, []);

  const handleRegister = useCallback(async () => {
    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await register(values);
      Alert.alert('Registrasi Berhasil', 'Akun berhasil dibuat dan kamu sudah login.');
    } catch (error) {
      Alert.alert('Registrasi Gagal', error.message || 'Akun belum bisa dibuat.');
    }
  }, [register, values]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardView}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 28 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <AppButton
            title="Kembali"
            variant="outline"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            textStyle={styles.backText}
          />
          <View style={styles.iconWrap}>
            <Ionicons name="person-add" size={28} color={colors.primary} />
          </View>
          <Text style={styles.title}>Buat Akun</Text>
          <Text style={styles.subtitle}>Daftar untuk menyimpan wishlist dan menjual barang kampus.</Text>
        </View>

        <View style={styles.form}>
          <AppInput
            label="Nama"
            value={values.name}
            onChangeText={(text) => updateValue('name', text)}
            placeholder="Nama lengkap"
            error={errors.name}
            autoCapitalize="words"
            textContentType="name"
          />
          <AppInput
            label="Email"
            value={values.email}
            onChangeText={(text) => updateValue('email', text)}
            placeholder="nama@email.com"
            error={errors.email}
            keyboardType="email-address"
            textContentType="emailAddress"
          />
          <AppInput
            label="Password"
            value={values.password}
            onChangeText={(text) => updateValue('password', text)}
            placeholder="Minimal 6 karakter"
            error={errors.password}
            secureTextEntry
            textContentType="newPassword"
          />
          <AppInput
            label="Konfirmasi Password"
            value={values.confirmPassword}
            onChangeText={(text) => updateValue('confirmPassword', text)}
            placeholder="Ulangi password"
            error={errors.confirmPassword}
            secureTextEntry
            textContentType="newPassword"
          />
          <AppButton title="Daftar Sekarang" onPress={handleRegister} loading={isSubmitting} />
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
    paddingHorizontal: 22,
  },
  header: {
    marginBottom: 24,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 40,
    paddingHorizontal: 14,
    marginBottom: 22,
  },
  backText: {
    fontSize: 14,
  },
  iconWrap: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    color: colors.text,
    fontSize: 29,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
    lineHeight: 22,
  },
  form: {
    gap: 16,
  },
});
