/**
 * Shared formatting and ID generation utilities.
 */

export function formatCurrency(amount) {
  return `$${Number(amount || 0).toFixed(2)}`;
}

export function formatOrderDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function generateOrderId() {
  return 'PH-' + Math.floor(100000 + Math.random() * 900000);
}

export function generatePrescriptionId() {
  return 'RX-' + Math.floor(10000 + Math.random() * 90000);
}
