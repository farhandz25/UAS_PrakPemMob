import React, { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import colors from '../constants/colors';
import { useProducts } from '../context/ProductContext';
import { useWishlist } from '../context/WishlistContext';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { products, categories, isLoading, isRefreshing, error, loadProducts, refreshProducts } = useProducts();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery);
      const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, query, selectedCategory]);

  const handleWishlistPress = useCallback(
    async (product) => {
      const added = await toggleWishlist(product);
      if (added) {
        Alert.alert('Wishlist Ditambahkan', `${product.title} masuk ke wishlist.`);
      }
    },
    [toggleWishlist],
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

  const listHeader = useMemo(
    () => (
      <View style={styles.header}>
        <Text style={styles.greeting}>KampusMarket</Text>
        <Text style={styles.title}>Temukan barang bekas mahasiswa yang masih layak pakai.</Text>
        <SearchBar value={query} onChangeText={setQuery} />
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <CategoryChip
              label={item}
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
        />
      </View>
    ),
    [categories, query, selectedCategory],
  );

  if (isLoading) {
    return <Loading message="Mengambil produk KampusMarket..." />;
  }

  if (error) {
    return (
      <View style={[styles.errorContainer, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
        <EmptyState
          title="Produk belum tersedia"
          message={error}
          icon="cloud-offline-outline"
          buttonTitle="Coba Lagi"
          onButtonPress={() => loadProducts()}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={filteredProducts}
        keyExtractor={keyExtractor}
        renderItem={renderProduct}
        numColumns={2}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <EmptyState
            title="Produk tidak ditemukan"
            message="Coba kata kunci atau kategori lain."
            icon="search-outline"
          />
        }
        contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 88 }]}
        columnWrapperStyle={filteredProducts.length > 0 ? styles.columnWrapper : undefined}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
        refreshing={isRefreshing}
        onRefresh={refreshProducts}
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
  errorContainer: {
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
    paddingBottom: 10,
    gap: 14,
  },
  greeting: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 31,
  },
  categoryList: {
    paddingVertical: 2,
  },
  columnWrapper: {
    alignItems: 'stretch',
  },
});
