import { formatOrderDate, generateOrderId } from './formatters';

/**
 * Builds a normalized order record from the active cart, calculated totals, and checkout form data.
 */
export function buildOrder({ cart, calculations, orderDetails }) {
  return {
    orderId: generateOrderId(),
    date: formatOrderDate(new Date()),
    status: 'Processing',
    deliveryEstimated: 'Tomorrow by 2:00 PM',
    shippingAddress: orderDetails.address || '742 Evergreen Terrace, Springfield 97477',
    recipientName: orderDetails.name || 'Mayank Singh',
    recipientPhone: orderDetails.phone || '8354059397',
    paymentMethod: orderDetails.paymentMethod || 'Cash on Delivery',
    deliveryWindow: orderDetails.deliveryWindow || 'Standard Delivery',
    items: [...cart],
    itemsCount: calculations.totalItems,
    subtotal: calculations.subtotal.toFixed(2),
    discount: calculations.discountAmount.toFixed(2),
    deliveryFee: calculations.deliveryFee.toFixed(2),
    tax: calculations.tax.toFixed(2),
    total: calculations.grandTotal.toFixed(2)
  };
}
