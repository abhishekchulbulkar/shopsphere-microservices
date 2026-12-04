import api from '../services/api';

import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const CartContext = createContext(null);

// Identify the currently authenticated customer using JWT sub.
const getCustomerId = () => {
  try {
    const token =
      localStorage.getItem('token') ||
      sessionStorage.getItem('token');

    if (!token) return null;

    const payload = JSON.parse(
      atob(
        token.split('.')[1]
          .replace(/-/g, '+')
          .replace(/_/g, '/')
      )
    );

    return payload.sub || null;
  } catch (error) {
    console.error('Unable to identify customer:', error);
    return null;
  }
};

// Generate a separate storage key for each customer.
const getCartKey = (customerId) =>
  `shopsphere-cart-${encodeURIComponent(customerId)}`;

// Load a customer's saved cart.
const loadCart = (customerId) => {
  if (!customerId) return [];

  try {
    const savedCart = localStorage.getItem(
      getCartKey(customerId)
    );

    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Failed to load customer cart:', error);
    return [];
  }
};

export function CartProvider({ children }) {

  const [cartState, setCartState] = useState(() => {
    const customerId = getCustomerId();

    return {
      customerId,
      items: loadCart(customerId)
    };
  });

  // Listen for login and account changes.
  useEffect(() => {
    const handleAuthChange = () => {
      const customerId = getCustomerId();

      setCartState({
        customerId,
        items: loadCart(customerId)
      });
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

  // Refresh cart stock from Inventory Service
const refreshCartStock = async () => {
  if (!cartState.customerId || cartState.items.length === 0) return;

  const results = await Promise.all(
    cartState.items.map(async (item) => {
      try {
        const response = await api.get(
          `/api/inventory/get/${item.id}`
        );

        return {
          id: item.id,
          quantity: response.data.quantity
        };
      } catch (error) {
        console.error(`Stock refresh failed for product ${item.id}`, error);
        return null;
      }
    })
  );

  setCartState((previousState) => ({
    ...previousState,
    items: previousState.items.map((item) => {
      const updatedStock = results.find(
        (result) => result?.id === item.id
      );

      if (!updatedStock) return item;

      return {
        ...item,
        quantity: updatedStock.quantity,
        cartQuantity: Math.min(
          item.cartQuantity,
          updatedStock.quantity
        )
      };
    })
  }));
};

  // Persist cart only under its owner's identity.
  useEffect(() => {
    if (!cartState.customerId) return;

    localStorage.setItem(
      getCartKey(cartState.customerId),
      JSON.stringify(cartState.items)
    );
  }, [cartState]);

useEffect(() => {
  const handleFocus = () => {
    refreshCartStock();
  };

  window.addEventListener('focus', handleFocus);

  return () => {
    window.removeEventListener('focus', handleFocus);
  };
}, [cartState]);

  // Add product or increase existing quantity.
  const addToCart = (product, quantity = 1) => {
    if (!cartState.customerId) return;

    setCartState((previousState) => {
      const existingItem = previousState.items.find(
        (item) => item.id === product.id
      );

      let updatedItems;

      if (existingItem) {
        updatedItems = previousState.items.map((item) =>
          item.id === product.id
            ? {
                ...item,
                cartQuantity: Math.min(
                  item.quantity,
                  item.cartQuantity + quantity
                )
              }
            : item
        );
      } else {
        updatedItems = [
          ...previousState.items,
          {
            ...product,
            cartQuantity: Math.min(
              product.quantity,
              quantity
            )
          }
        ];
      }

      return {
        ...previousState,
        items: updatedItems
      };
    });
  };

  // Update quantity.
  const updateQuantity = (productId, newQuantity) => {
    setCartState((previousState) => ({
      ...previousState,
      items: previousState.items.map((item) =>
        item.id === productId
          ? {
              ...item,
              cartQuantity: Math.max(
                1,
                Math.min(item.quantity, newQuantity)
              )
            }
          : item
      )
    }));
  };

  // Remove product.
  const removeFromCart = (productId) => {
    setCartState((previousState) => ({
      ...previousState,
      items: previousState.items.filter(
        (item) => item.id !== productId
      )
    }));
  };

  // Clear current customer's cart.
  const clearCart = () => {
    setCartState((previousState) => ({
      ...previousState,
      items: []
    }));
  };

  const cartItems = cartState.items;

  const totalItems = cartItems.reduce(
    (total, item) => total + item.cartQuantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.cartQuantity,
    0
  );

  return (
    <CartContext.Provider
     value={{
  cartItems,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  totalItems,
  subtotal,
  refreshCartStock
}}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart must be used inside CartProvider'
    );
  }

  return context;
}
