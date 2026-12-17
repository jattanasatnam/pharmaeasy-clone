import { useState, useEffect, useMemo, useCallback } from 'react';
import { STORAGE_KEYS } from '../constants';
import { MEDICINES_DATA } from '../data';
import {
  readStorage,
  writeStorage,
  removeStorage,
  calculateCartTotals,
  validatePromoCode
} from '../utils';
import { useLocalStorage } from './useLocalStorage';

/**
 * Manages shopping cart items, promo codes, and financial calculations.
 */
export function useCart(showToast) {
  const [cart, setCart] = useLocalStorage(STORAGE_KEYS.CART, []);
  const [appliedPromo, setAppliedPromo] = useState(() => readStorage(STORAGE_KEYS.PROMO, ''));

  useEffect(() => {
    if (appliedPromo) {
      writeStorage(STORAGE_KEYS.PROMO, appliedPromo);
    } else {
      removeStorage(STORAGE_KEYS.PROMO);
    }
  }, [appliedPromo]);

  const addToCart = useCallback(
    (medicineId, qty = 1, notify = true) => {
      const med = MEDICINES_DATA.find((m) => m.id === Number(medicineId));
      if (!med) return false;

      setCart((prev) => {
        const index = prev.findIndex((item) => item.id === med.id);
        if (index > -1) {
          const next = [...prev];
          next[index] = {
            ...next[index],
            qty: Math.min(next[index].qty + Number(qty), 99)
          };
          return next;
        }
        return [
          ...prev,
          {
            id: med.id,
            name: med.name,
            brand: med.brand,
            category: med.category,
            price: med.price,
            originalPrice: med.originalPrice,
            image: med.image,
            prescriptionRequired: med.prescriptionRequired,
            qty: Number(qty)
          }
        ];
      });

      if (notify) {
        showToast('Added to Cart', `${qty}x ${med.name} added to your bag`, 'success');
      }
      return true;
    },
    [setCart, showToast]
  );

  const updateCartQty = useCallback(
    (medicineId, newQty) => {
      const targetId = Number(medicineId);
      setCart((prev) => {
        if (newQty <= 0) {
          return prev.filter((item) => item.id !== targetId);
        }
        return prev.map((item) =>
          item.id === targetId ? { ...item, qty: Math.min(newQty, 99) } : item
        );
      });
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (medicineId, notify = true) => {
      const targetId = Number(medicineId);
      const item = cart.find((i) => i.id === targetId);
      setCart((prev) => prev.filter((i) => i.id !== targetId));
      if (notify && item) {
        showToast('Item Removed', `${item.name} removed from your cart`, 'info');
      }
    },
    [cart, setCart, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo('');
  }, [setCart]);

  const cartCalculations = useMemo(
    () => calculateCartTotals(cart, appliedPromo),
    [cart, appliedPromo]
  );

  const applyPromoCode = useCallback(
    (code) => {
      const result = validatePromoCode(code, cartCalculations.subtotal);
      if (result.success) {
        setAppliedPromo(result.cleanCode);
      }
      return { success: result.success, message: result.message };
    },
    [cartCalculations.subtotal]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo('');
  }, []);

  return {
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCalculations,
    appliedPromo,
    applyPromoCode,
    removePromoCode
  };
}
