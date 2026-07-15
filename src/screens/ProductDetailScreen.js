import React, { useCallback } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import RatingStars from '../components/RatingStars';
import colors from '../constants/colors';
import { useWishlist } from '../context/WishlistContext';
import { formatRupiah } from '../utils/formatCurrency';

export default function ProductDetailScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const product = route.params?.product;
  const { addToWishlist, isWishlisted } = useWishlist();

  const handleAddWishlist = useCallback(async () => {
    if (!product) {
      return;
    }

    const added = await addToWishlist(product);
    if (added) {
      Alert.alert('Wishlist Ditambahkan', `${product.title} masuk ke wishlist.`);
    } else {
      Alert.alert('Sudah Ada', `${product.title} sudah ada di wishlist.`);
    }
  }, [addToWishlist, product]);

  if (!product) {
    return (
      <View style={[styles.fallback, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
        <Text style={styles.fallbackTitle}>Produk tidak ditemukan.</Text>
        <AppButton title="Kembali" onPress={() => navigation.goBack()} style={styles.fallbackButton} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
      >
        <View style={styles.imageWrap}>
          <Image source={{ uri: product.images?.[0] || product.thumbnail }} style={styles.image} resizeMode="cover" />
          <AppButton
            title="Kembali"
            variant="outline"
            onPress={() => navigation.goBack()}
            style={[styles.backButton, { top: insets.top + 12 }]}
            textStyle={styles.backText}
          />
        </View>
        <View style={styles.content}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
          <Text style={styles.title}>{product.title}</Text>
          <RatingStars rating={product.rating} size={18} />
          <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Brand</Text>
              <Text style={styles.infoValue}>{product.brand}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Stock</Text>
              <Text style={styles.infoValue}>{product.stock}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Kategori</Text>
              <Text style={styles.infoValue}>{product.category}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Rating</Text>
              <Text style={styles.infoValue}>{Number(product.rating).toFixed(1)}</Text>
            </View>
          </View>

          <AppButton
            title={isWishlisted(product.id) ? 'Sudah di Wishlist' : 'Add to Wishlist'}
            onPress={handleAddWishlist}
            variant={isWishlisted(product.id) ? 'outline' : 'primary'}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  fallback: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: colors.background,
  },
  fallbackTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  fallbackButton: {
    marginTop: 18,
  },
  imageWrap: {
    height: 360,
    backgroundColor: colors.primarySoft,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    left: 18,
    minHeight: 40,
    paddingHorizontal: 14,
  },
  backText: {
    fontSize: 14,
  },
  content: {
    padding: 22,
    gap: 14,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  categoryText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'capitalize',
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  price: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: '900',
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 23,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoBox: {
    flexBasis: '47%',
    flexGrow: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    gap: 6,
  },
  infoLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '800',
  },
  infoValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'capitalize',
  },
});
