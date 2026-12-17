import React from 'react';

export default function MiniCartFooter({ subtotal, onViewCart, onContinueShopping }) {
  return (
    <div className="drawer-footer">
      <div className="drawer-subtotal-row">
        <span className="drawer-subtotal-label">Subtotal</span>
        <span className="drawer-subtotal-val">${subtotal.toFixed(2)}</span>
      </div>
      <p className="drawer-tax-note">
        Taxes and delivery calculated at checkout
      </p>
      <div className="drawer-btn-group">
        <button
          type="button"
          className="btn btn-primary btn-block btn-lg"
          onClick={onViewCart}
        >
          View Cart &amp; Checkout &rarr;
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-block"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
