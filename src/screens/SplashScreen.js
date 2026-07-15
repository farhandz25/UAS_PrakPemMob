import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import colors from '../constants/colors';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons name="storefront" size={54} color={colors.surface} />
      </View>
      <Text style={styles.title}>KampusMarket</Text>
      <Text style={styles.subtitle}>Marketplace barang bekas mahasiswa</Text>
      <ActivityIndicator color={colors.surface} size="large" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    padding: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryDark,
    marginBottom: 22,
  },
  title: {
    color: colors.surface,
    fontSize: 34,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.primarySoft,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },
  loader: {
    marginTop: 34,
  },
});
