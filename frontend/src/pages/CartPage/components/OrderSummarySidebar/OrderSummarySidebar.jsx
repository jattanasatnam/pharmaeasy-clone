import React from 'react';
import PromoCodeBox from './PromoCodeBox';
import PricingBreakdown from './PricingBreakdown';

export default function OrderSummarySidebar({
  promoInput,
  onPromoInputChange,
  onApplyPromo,
  onQuickApplyPromo,
  appliedPromo,
  onRemovePromo,
  calculations,
  onOpenCheckout
}) {
  return (
    <aside className="order-summary-card">
      <h3 className="order-summary-heading">Order Summary</h3>

      <PromoCodeBox
        promoInput={promoInput}
        onPromoInputChange={onPromoInputChange}
        onApplyPromo={onApplyPromo}
        onQuickApplyPromo={onQuickApplyPromo}
        appliedPromo={appliedPromo}
        promoLabel={calculations.promoLabel}
        onRemovePromo={onRemovePromo}
      />

      <PricingBreakdown calculations={calculations} />

      <div className="order-summary-cta">
        <button
          type="button"
          className="btn btn-primary btn-block btn-lg"
          onClick={onOpenCheckout}
        >
          Proceed to Checkout &rarr;
        </button>
      </div>

      <div className="order-trust-points">
        <div>🔒 256-Bit SSL Encrypted Healthcare Checkout</div>
        <div>👨‍⚕️ Verified by licensed clinical pharmacists</div>
        <div>💵 Cash on delivery available nationwide</div>
      </div>
    </aside>
  );
}
