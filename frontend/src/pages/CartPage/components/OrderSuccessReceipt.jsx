import React from 'react';

export default function OrderSuccessReceipt({ order, onTrackOrder, onContinueShopping }) {
  return (
    <div className="page-container order-receipt-page">
      <div className="order-receipt-card">
        <div className="order-receipt-icon">🎉</div>
        <h1 className="order-receipt-title">Order Placed Successfully!</h1>
        <p className="order-receipt-desc">
          Thank you for trusting MedFind. Your medication order is verified and is being dispatched by licensed pharmacists.
        </p>

        <div className="order-receipt-summary">
          <div className="order-receipt-row">
            <span className="order-receipt-label">Order Tracking ID:</span>
            <strong className="order-receipt-id">#{order.orderId}</strong>
          </div>
          <div className="order-receipt-row">
            <span className="order-receipt-label">Estimated Delivery:</span>
            <strong>{order.deliveryEstimated}</strong>
          </div>
          <div className="order-receipt-row">
            <span className="order-receipt-label">Delivery Address:</span>
            <strong className="order-receipt-address">{order.shippingAddress}</strong>
          </div>
          <div className="order-receipt-total-row">
            <span className="order-receipt-label">Total Amount:</span>
            <strong className="order-receipt-total-val">
              ${order.total} ({order.paymentMethod})
            </strong>
          </div>
        </div>

        <div className="order-receipt-actions">
          <button
            type="button"
            className="btn btn-primary btn-block btn-lg"
            onClick={onTrackOrder}
          >
            Track Order in Profile &rarr;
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
    </div>
  );
}
