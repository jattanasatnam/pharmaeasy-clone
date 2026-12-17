import React from 'react';
import { Modal } from '../../../../components';
import CheckoutFormFields from './CheckoutFormFields';
import PaymentMethodSelector from './PaymentMethodSelector';

export default function CheckoutModal({
  isOpen,
  onClose,
  onSubmit,
  grandTotal,
  formState
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <div className="checkout-modal-header">
        <h3 className="checkout-modal-title">
          <span>🏥</span> Secure Pharmacy Checkout
        </h3>
        <button type="button" className="drawer-close-btn" onClick={onClose}>
          &times;
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <CheckoutFormFields formState={formState} />

        <PaymentMethodSelector
          paymentOption={formState.paymentOption}
          onChange={formState.setPaymentOption}
        />

        <div className="checkout-total-box">
          <span>Total Payable:</span>
          <span className="checkout-total-amount">${grandTotal.toFixed(2)}</span>
        </div>

        <div className="checkout-actions">
          <button
            type="button"
            className="btn btn-secondary checkout-back-btn"
            onClick={onClose}
          >
            Back
          </button>
          <button
            type="submit"
            className="btn btn-primary btn-lg checkout-submit-btn"
          >
            Confirm &amp; Place Order
          </button>
        </div>
      </form>
    </Modal>
  );
}
