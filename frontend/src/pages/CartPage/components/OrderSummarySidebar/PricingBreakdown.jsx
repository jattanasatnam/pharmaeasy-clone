import React from 'react';

export default function PricingBreakdown({ calculations }) {
  const {
    subtotal,
    totalItems,
    discountAmount,
    deliveryFee,
    tax,
    grandTotal,
    totalSavings
  } = calculations;

  return (
    <div className="pricing-breakdown">
      <div className="pricing-row">
        <span className="pricing-label">Subtotal ({totalItems} items)</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      {discountAmount > 0 && (
        <div className="pricing-row pricing-row--discount">
          <span>Coupon Savings</span>
          <span>-${discountAmount.toFixed(2)}</span>
        </div>
      )}

      <div className="pricing-row">
        <span className="pricing-label">Express Delivery</span>
        <span>
          {deliveryFee === 0 ? (
            <strong className="pricing-free">FREE</strong>
          ) : (
            `$${deliveryFee.toFixed(2)}`
          )}
        </span>
      </div>

      <div className="pricing-row">
        <span className="pricing-label">Estimated Tax (5%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      {totalSavings > 0 && (
        <div className="pricing-savings-box">
          <span>Total Money Saved:</span>
          <span>${totalSavings.toFixed(2)}</span>
        </div>
      )}

      <div className="pricing-grand-total">
        <span>Grand Total</span>
        <span className="pricing-grand-total-val">${grandTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
