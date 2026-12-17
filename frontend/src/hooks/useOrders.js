import { useCallback } from 'react';
import { STORAGE_KEYS } from '../constants';
import { buildOrder } from '../utils';
import { useLocalStorage } from './useLocalStorage';

/**
 * Manages order history, order placement, and one-click reordering.
 */
export function useOrders({
  cart,
  cartCalculations,
  clearCart,
  addToCart,
  showToast,
  setIsCartDrawerOpen
}) {
  const [orders, setOrders] = useLocalStorage(STORAGE_KEYS.ORDERS, []);

  const placeOrder = useCallback(
    (orderDetails) => {
      if (cart.length === 0) return null;

      const newOrder = buildOrder({
        cart,
        calculations: cartCalculations,
        orderDetails
      });

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cart, cartCalculations, clearCart, setOrders]
  );

  const reorder = useCallback(
    (orderId) => {
      const targetOrder = orders.find((o) => o.orderId === orderId);
      if (targetOrder && targetOrder.items) {
        targetOrder.items.forEach((item) => {
          addToCart(item.id, item.qty, false);
        });
        showToast('Reorder Added', 'All items from this order have been placed in your bag', 'success');
        setIsCartDrawerOpen(true);
      }
    },
    [orders, addToCart, showToast, setIsCartDrawerOpen]
  );

  return {
    orders,
    placeOrder,
    reorder
  };
}
