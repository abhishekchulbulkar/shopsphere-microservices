
import { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext();

const getCustomerWishlist = () => {
  try {
    const token =
      localStorage.getItem('token') ||
      sessionStorage.getItem('token');

    if (!token) return [];

    const payload = JSON.parse(atob(token.split('.')[1]));
    const customerId = payload.sub;

    if (!customerId) return [];

    const storageKey =
      `shopsphere-wishlist-${encodeURIComponent(customerId)}`;

    return JSON.parse(localStorage.getItem(storageKey) || '[]');

  } catch (error) {
    console.error('Unable to load wishlist:', error);
    return [];
  }
};

export const WishlistProvider = ({ children }) => {

  // Load wishlist immediately during initialization
  const [wishlistItems, setWishlistItems] = useState(getCustomerWishlist);

  // Save wishlist whenever it changes
  useEffect(() => {
    const token =
      localStorage.getItem('token') ||
      sessionStorage.getItem('token');

    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));

      if (!payload.sub) return;

      const storageKey =
        `shopsphere-wishlist-${encodeURIComponent(payload.sub)}`;

      localStorage.setItem(
        storageKey,
        JSON.stringify(wishlistItems)
      );

    } catch (error) {
      console.error('Unable to save wishlist:', error);
    }
  }, [wishlistItems]);

  // Reload wishlist when authentication changes
  useEffect(() => {
    const handleAuthChange = () => {
      setWishlistItems(getCustomerWishlist());
    };

    window.addEventListener(
      'shopsphere-auth-changed',
      handleAuthChange
    );

    return () => {
      window.removeEventListener(
        'shopsphere-auth-changed',
        handleAuthChange
      );
    };
  }, []);

  const addToWishlist = (product) => {
    setWishlistItems(previous => {
      if (previous.some(item => item.id === product.id)) {
        return previous;
      }

      return [...previous, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(previous =>
      previous.filter(item => item.id !== productId)
    );
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        clearWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      'useWishlist must be used within WishlistProvider'
    );
  }

  return context;
};
