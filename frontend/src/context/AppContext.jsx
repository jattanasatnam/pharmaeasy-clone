import React, { createContext, useContext } from 'react';
import {
  useTheme,
  useToast,
  useCart,
  useWishlist,
  useOrders,
  useNavigation
} from '../hooks';

const AppContext = createContext();

export function AppProvider({ children }) {
  const { theme, toggleTheme } = useTheme();
  const { toasts, showToast, removeToast } = useToast();
  const navigationState = useNavigation();
  const cartState = useCart(showToast);
  const wishlistState = useWishlist(cartState.addToCart, showToast);
  const ordersState = useOrders({
    cart: cartState.cart,
    cartCalculations: cartState.cartCalculations,
    clearCart: cartState.clearCart,
    addToCart: cartState.addToCart,
    showToast,
    setIsCartDrawerOpen: navigationState.setIsCartDrawerOpen
  });

  const value = {
    theme,
    toggleTheme,
    ...cartState,
    ...wishlistState,
    ...ordersState,
    toasts,
    showToast,
    removeToast,
    ...navigationState
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
