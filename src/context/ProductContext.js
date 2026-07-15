import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { fetchProducts } from '../services/api';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadProducts = useCallback(async ({ refreshing = false } = {}) => {
    if (refreshing) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    setError('');

    try {
      const nextProducts = await fetchProducts();
      setProducts(nextProducts);
    } catch (requestError) {
      setError(requestError.message || 'Gagal memuat produk.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const refreshProducts = useCallback(() => {
    loadProducts({ refreshing: true });
  }, [loadProducts]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map((product) => product.category).filter(Boolean)));
    return ['Semua', ...uniqueCategories];
  }, [products]);

  const value = useMemo(
    () => ({
      products,
      categories,
      isLoading,
      isRefreshing,
      error,
      loadProducts,
      refreshProducts,
    }),
    [categories, error, isLoading, isRefreshing, loadProducts, products, refreshProducts],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useProducts harus digunakan di dalam ProductProvider.');
  }

  return context;
}
