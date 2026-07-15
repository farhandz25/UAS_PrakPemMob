import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import colors from '../constants/colors';

export default function Loading({ message = 'Memuat data...' }) {
  return (
    <View style={styles.container}>
      <View style={styles.skeletonRow}>
        <View style={styles.skeletonCard} />
        <View style={styles.skeletonCard} />
      </View>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 18,
  },
  skeletonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  skeletonCard: {
    width: 92,
    height: 116,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
  },
  message: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
});
