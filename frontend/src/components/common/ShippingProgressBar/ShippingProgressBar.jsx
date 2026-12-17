import React from 'react';
import './ShippingProgressBar.css';

export default function ShippingProgressBar({
  freeShippingQualified,
  amountToFreeShipping,
  freeShippingProgress,
  variant = 'drawer'
}) {
  const message = freeShippingQualified
    ? "🎉 You've unlocked FREE Express Delivery!"
    : variant === 'drawer'
      ? `Add $${amountToFreeShipping.toFixed(2)} more for FREE Delivery`
      : `Add $${amountToFreeShipping.toFixed(2)} more for FREE Delivery!`;

  if (variant === 'banner') {
    return (
      <div className="shipping-tier-card">
        <div className="shipping-tier-header">
          <span>🚚 Express Delivery Progress</span>
          <span className="tier-amount">{message}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${freeShippingProgress}%` }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="drawer-shipping-bar">
      <div className="shipping-bar-text">
        <span>🚚</span>
        <span>{message}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${freeShippingProgress}%` }}></div>
      </div>
    </div>
  );
}
