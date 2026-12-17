import { useCallback } from 'react';
import { STORAGE_KEYS } from '../constants';
import { MEDICINES_DATA } from '../data';
import { useLocalStorage } from './useLocalStorage';

/**
 * Manages saved wishlist items and bulk transfer to cart.
 */
export function useWishlist(addToCart, showToast) {
  const [wishlist, setWishlist] = useLocalStorage(STORAGE_KEYS.WISHLIST, []);

  const isInWishlist = useCallback(
    (medicineId) => wishlist.some((item) => item.id === Number(medicineId)),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (medicineId) => {
      const med = MEDICINES_DATA.find((m) => m.id === Number(medicineId));
      if (!med) return false;

      const exists = wishlist.some((i) => i.id === med.id);
      if (exists) {
        setWishlist((prev) => prev.filter((i) => i.id !== med.id));
        showToast('Removed from Wishlist', `${med.name} removed from saved items`, 'info');
        return false;
      }

      setWishlist((prev) => [
        ...prev,
        {
          id: med.id,
          name: med.name,
          brand: med.brand,
          category: med.category,
          price: med.price,
          image: med.image,
          inStock: med.inStock
        }
      ]);
      showToast('Saved to Wishlist', `${med.name} saved for later`, 'success');
      return true;
    },
    [wishlist, setWishlist, showToast]
  );

  const moveAllWishlistToCart = useCallback(() => {
    if (wishlist.length === 0) return;
    wishlist.forEach((item) => {
      addToCart(item.id, 1, false);
    });
    setWishlist([]);
    showToast('All Items Moved', 'All saved items transferred to your shopping bag', 'success');
  }, [wishlist, addToCart, setWishlist, showToast]);

  return {
    wishlist,
    isInWishlist,
    toggleWishlist,
    moveAllWishlistToCart
  };
}
