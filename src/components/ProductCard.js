import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import colors from '../constants/colors';
import { formatRupiah } from '../utils/formatCurrency';
import RatingStars from './RatingStars';

function ProductCard({ product, onPress, onWishlistPress, wishlisted = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressedCard]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        <Pressable
          accessibilityRole="button"
          onPress={onWishlistPress}
          hitSlop={10}
          style={styles.wishlistButton}
        >
          <Ionicons
            name={wishlisted ? 'heart' : 'heart-outline'}
            size={20}
            color={wishlisted ? colors.danger : colors.primary}
          />
        </Pressable>
      </View>
      <View style={styles.content}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <RatingStars rating={product.rating} />
        <Text style={styles.price} numberOfLines={1}>
          {formatRupiah(product.price)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 268,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    margin: 6,
  },
  pressedCard: {
    opacity: 0.88,
  },
  imageWrap: {
    height: 138,
    backgroundColor: colors.primarySoft,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 12,
    gap: 7,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  title: {
    minHeight: 38,
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 19,
  },
  price: {
    marginTop: 'auto',
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
});

export default memo(ProductCard);
