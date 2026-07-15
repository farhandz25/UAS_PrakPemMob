import React, { useCallback } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import colors from '../constants/colors';
import { useWishlist } from '../context/WishlistContext';

export default function WishlistScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { wishlist, isWishlisted, removeFromWishlist } = useWishlist();

  const handleWishlistPress = useCallback(
    async (product) => {
      await removeFromWishlist(product.id);
      Alert.alert('Wishlist Dihapus', `${product.title} dihapus dari wishlist.`);
    },
    [removeFromWishlist],
  );

  const renderProduct = useCallback(
    ({ item }) => (
      <ProductCard
        product={item}
        wishlisted={isWishlisted(item.id)}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
        onWishlistPress={() => handleWishlistPress(item)}
      />
    ),
    [handleWishlistPress, isWishlisted, navigation],
  );

  const keyExtractor = useCallback((item) => String(item.id), []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={wishlist}
        keyExtractor={keyExtractor}
        renderItem={renderProduct}
        numColumns={2}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Wishlist</Text>
            <Text style={styles.subtitle}>{wishlist.length} barang tersimpan untuk dilihat nanti.</Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Wishlist masih kosong"
            message="Simpan barang incaranmu dari halaman Home."
            icon="heart-outline"
          />
        }
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 88 }]}
        columnWrapperStyle={wishlist.length > 0 ? styles.columnWrapper : undefined}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
        refreshing={false}
        onRefresh={() => {}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 14,
  },
  header: {
    paddingHorizontal: 6,
    paddingTop: 18,
    paddingBottom: 12,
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
  },
  columnWrapper: {
    alignItems: 'stretch',
  },
});
