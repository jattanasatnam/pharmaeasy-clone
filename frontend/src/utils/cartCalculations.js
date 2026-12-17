import {
  PROMO_CODES,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  TAX_RATE
} from '../data';

/**
 * Computes cart subtotal, discounts, shipping progress, tax, and grand total.
 */
export function calculateCartTotals(cart, appliedPromo) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  let discountAmount = 0;
  let promoLabel = '';

  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const promo = PROMO_CODES[appliedPromo];
    if (promo.type === 'percent') {
      discountAmount = subtotal * (promo.value / 100);
      promoLabel = `${promo.value}% Off (${appliedPromo})`;
    } else if (promo.type === 'flat') {
      discountAmount = Math.min(promo.value, subtotal);
      promoLabel = `$${promo.value.toFixed(2)} Off (${appliedPromo})`;
    } else if (promo.type === 'shipping') {
      promoLabel = `Free Delivery (${appliedPromo})`;
    }
  }

  const freeShippingQualified = subtotal >= FREE_SHIPPING_THRESHOLD || appliedPromo === 'FREESHIP';
  const deliveryFee = subtotal === 0 || freeShippingQualified ? 0.0 : STANDARD_DELIVERY_FEE;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = taxableAmount > 0 ? taxableAmount * TAX_RATE : 0;
  const grandTotal = Math.max(0, taxableAmount + deliveryFee + tax);

  const regularTotal = cart.reduce((sum, item) => {
    const orig = item.originalPrice || item.price;
    return sum + orig * item.qty;
  }, 0);
  const totalSavings = Math.max(
    0,
    regularTotal - subtotal + discountAmount + (freeShippingQualified && subtotal > 0 ? STANDARD_DELIVERY_FEE : 0)
  );

  return {
    subtotal,
    totalItems,
    discountAmount,
    promoLabel,
    deliveryFee,
    tax,
    grandTotal,
    freeShippingQualified,
    amountToFreeShipping,
    freeShippingProgress,
    totalSavings
  };
}

/**
 * Validates and normalizes a promotional coupon code against the current subtotal.
 */
export function validatePromoCode(code, subtotal) {
  const cleanCode = (code || '').trim().toUpperCase();
  if (!PROMO_CODES[cleanCode]) {
    return { success: false, cleanCode: '', message: 'Invalid promotional coupon code.' };
  }

  const promo = PROMO_CODES[cleanCode];
  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return {
      success: false,
      cleanCode: '',
      message: `Minimum order subtotal of $${promo.minSubtotal.toFixed(2)} required for code ${cleanCode}.`
    };
  }

  return {
    success: true,
    cleanCode,
    message: `Coupon applied: ${promo.label}`
  };
}
