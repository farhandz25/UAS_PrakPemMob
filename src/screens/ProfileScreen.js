import React, { useCallback } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import colors from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();

  const handleLogout = useCallback(() => {
    Alert.alert('Logout', 'Keluar dari KampusMarket?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          Alert.alert('Logout Berhasil', 'Kamu sudah keluar dari akun.');
        },
      },
    ]);
  }, [logout]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 90 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Kelola akun dan aktivitas belanja kampusmu.</Text>
      </View>

      <View style={styles.profileCard}>
        <Image source={{ uri: user?.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user?.name || 'Mahasiswa'}</Text>
        <Text style={styles.email}>{user?.email || 'user@kampusmarket.id'}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <View style={styles.statIcon}>
            <Ionicons name="heart" size={22} color={colors.primary} />
          </View>
          <Text style={styles.statValue}>{wishlistCount}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statBox}>
          <View style={styles.statIcon}>
            <Ionicons name="shield-checkmark" size={22} color={colors.success} />
          </View>
          <Text style={styles.statValue}>Aktif</Text>
          <Text style={styles.statLabel}>Session</Text>
        </View>
      </View>

      <View style={styles.infoPanel}>
        <View style={styles.infoRow}>
          <Ionicons name="storefront-outline" size={22} color={colors.primary} />
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoTitle}>KampusMarket</Text>
            <Text style={styles.infoText}>Marketplace barang bekas mahasiswa.</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="sync-outline" size={22} color={colors.primary} />
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoTitle}>Data Tersimpan</Text>
            <Text style={styles.infoText}>Session, profil, dan wishlist tersimpan otomatis.</Text>
          </View>
        </View>
      </View>

      <AppButton title="Logout" variant="danger" onPress={handleLogout} style={styles.logoutButton} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 22,
    marginBottom: 18,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 6,
    lineHeight: 21,
  },
  profileCard: {
    marginHorizontal: 22,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    padding: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primarySoft,
    marginBottom: 14,
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  email: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 5,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 22,
    gap: 12,
    marginTop: 14,
  },
  statBox: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 3,
  },
  infoPanel: {
    marginHorizontal: 22,
    marginTop: 14,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  infoTextWrap: {
    flex: 1,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  infoText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
    marginTop: 2,
  },
  logoutButton: {
    marginHorizontal: 22,
    marginTop: 20,
  },
});
