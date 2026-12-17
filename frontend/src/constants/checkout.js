export const PAYMENT_METHODS = [
  {
    value: 'Cash on Delivery',
    icon: '💵',
    title: 'Cash on Delivery (COD)',
    suffix: ' - Pay when package arrives'
  },
  {
    value: 'Credit/Debit Card',
    icon: '💳',
    title: 'Credit or Debit Card',
    suffix: ' (Visa, Mastercard, Amex)'
  },
  {
    value: 'UPI / Digital Wallet',
    icon: '📱',
    title: 'Instant UPI / Digital Wallet',
    suffix: ' (Apple Pay, Google Pay)'
  }
];

export const DELIVERY_WINDOWS = [
  { value: 'express', label: '🚀 Priority Express (Within 2 Hours)' },
  { value: 'standard', label: '📦 Standard Delivery (Tomorrow Morning)' },
  { value: 'evening', label: '🌙 Evening Delivery (6:00 PM - 9:00 PM)' }
];

export const QUICK_COUPONS = [
  { code: 'WELCOME15', label: '🏷️ WELCOME15 (15% off)' },
  { code: 'FREESHIP', label: '🚚 FREESHIP' },
  { code: 'SAVE5', label: '💵 SAVE5 ($5 off $20+)' }
];

export const DEFAULT_CHECKOUT_FORM = {
  fullName: 'Mayank Singh',
  phone: '8354059397',
  address: '742 Evergreen Terrace, Suite 102',
  city: 'Springfield',
  zip: '97477',
  deliveryWindow: 'standard',
  paymentOption: 'Cash on Delivery'
};
