import React from 'react';
import { QUICK_COUPONS } from '../../../../constants';

export default function PromoCodeBox({
  promoInput,
  onPromoInputChange,
  onApplyPromo,
  onQuickApplyPromo,
  appliedPromo,
  promoLabel,
  onRemovePromo
}) {
  return (
    <div className="promo-box-wrap">
      <form className="promo-form" onSubmit={onApplyPromo}>
        <input
          type="text"
          className="promo-input"
          placeholder="Promo Code"
          value={promoInput}
          onChange={(e) => onPromoInputChange(e.target.value)}
        />
        <button type="submit" className="btn btn-primary promo-apply-btn">
          Apply
        </button>
      </form>

      <div className="promo-chips-list">
        {QUICK_COUPONS.map((chip) => (
          <button
            key={chip.code}
            type="button"
            className="promo-chip promo-chip-compact"
            onClick={() => onQuickApplyPromo(chip.code)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {appliedPromo && (
        <div className="applied-promo-banner">
          <span className="applied-promo-text">
            ✓ {promoLabel || appliedPromo}
          </span>
          <button
            type="button"
            className="applied-promo-remove"
            onClick={onRemovePromo}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
