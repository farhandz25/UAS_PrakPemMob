import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import storageKeys from '../constants/storageKeys';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function restoreWishlist() {
      try {
        const value = await AsyncStorage.getItem(storageKeys.wishlist);
        if (isMounted && value) {
          setWishlist(JSON.parse(value));
        }
      } catch (error) {
        await AsyncStorage.removeItem(storageKeys.wishlist);
      }
    }

    restoreWishlist();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistWishlist = useCallback(async (nextWishlist) => {
    setWishlist(nextWishlist);
    await AsyncStorage.setItem(storageKeys.wishlist, JSON.stringify(nextWishlist));
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.some((product) => product.id === productId),
    [wishlist],
  );

  const addToWishlist = useCallback(
    async (product) => {
      if (isWishlisted(product.id)) {
        return false;
      }

      await persistWishlist([product, ...wishlist]);
      return true;
    },
    [isWishlisted, persistWishlist, wishlist],
  );

  const removeFromWishlist = useCallback(
    async (productId) => {
      const nextWishlist = wishlist.filter((product) => product.id !== productId);
      await persistWishlist(nextWishlist);
    },
    [persistWishlist, wishlist],
  );

  const toggleWishlist = useCallback(
    async (product) => {
      if (isWishlisted(product.id)) {
        await removeFromWishlist(product.id);
        return false;
      }

      await addToWishlist(product);
      return true;
    },
    [addToWishlist, isWishlisted, removeFromWishlist],
  );

  const value = useMemo(
    () => ({
      wishlist,
      wishlistCount: wishlist.length,
      isWishlisted,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
    }),
    [addToWishlist, isWishlisted, removeFromWishlist, toggleWishlist, wishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error('useWishlist harus digunakan di dalam WishlistProvider.');
  }

  return context;
}
