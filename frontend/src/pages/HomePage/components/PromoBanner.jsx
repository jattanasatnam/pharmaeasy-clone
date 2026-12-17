import React from 'react';
import { useApp } from '../../../context';

export default function PromoBanner() {
  const { navigateTo, applyPromoCode, showToast } = useApp();

  const handleApplyCode = () => {
    applyPromoCode('WELCOME15');
    showToast('Coupon Applied', 'Promo code WELCOME15 (15% OFF) applied to your bag!', 'success');
  };

  return (
    <div className="promo-banner-wrap">
      <div className="promo-banner">
        <div>
          <span className="badge-tag badge-teal promo-banner-badge">
            Limited Time Offer
          </span>
          <h3 className="promo-banner-title">
            Get 15% OFF Your First Prescription Order
          </h3>
          <p className="promo-banner-desc">
            Enjoy free expedited delivery and verified consultation with licensed pharmacists.
          </p>
        </div>
        <div className="promo-banner-actions">
          <div className="promo-banner-code">
            WELCOME15
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleApplyCode}
          >
            Apply Code
          </button>
          <button
            type="button"
            className="btn btn-primary promo-banner-cta"
            onClick={() => navigateTo('medicines')}
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
}
