import React from 'react';
import { PAYMENT_METHODS } from '../../../../constants';

export default function PaymentMethodSelector({ paymentOption, onChange }) {
  return (
    <div className="checkout-payment-section">
      <label className="checkout-label checkout-payment-label">Payment Method</label>
      <div className="checkout-payment-list">
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.value}
            className={`checkout-payment-option ${paymentOption === method.value ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="paymentOption"
              value={method.value}
              checked={paymentOption === method.value}
              onChange={() => onChange(method.value)}
            />
            <span>
              {method.icon} <strong>{method.title}</strong>
              {method.suffix}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
