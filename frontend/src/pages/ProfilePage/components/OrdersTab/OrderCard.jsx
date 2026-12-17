import React from 'react';
import OrderTrackingStepper from './OrderTrackingStepper';

export default function OrderCard({ order, onReorder }) {
  return (
    <div className="order-card">
      <div className="order-card-header">
        <div>
          <span className="order-card-id">#{order.orderId}</span>
          <span className="order-card-date">{order.date}</span>
        </div>
        <span className="badge-tag badge-green">● {order.status}</span>
      </div>

      <OrderTrackingStepper />

      <div className="order-card-address">
        Delivery Address: <strong>{order.shippingAddress}</strong>
      </div>

      <div className="order-card-summary">
        <div>
          <span className="order-card-meta">
            {order.itemsCount} items &middot; Paid via {order.paymentMethod}
          </span>
        </div>
        <strong className="order-card-total">${order.total}</strong>
      </div>

      {order.items && order.items.length > 0 && (
        <div className="order-card-thumbs">
          {order.items.map((item, idx) => (
            <img
              key={idx}
              src={item.image}
              alt={item.name}
              title={`${item.name} (${item.qty}x)`}
              className="order-card-thumb"
            />
          ))}
        </div>
      )}

      <div className="order-card-footer">
        <button
          type="button"
          className="btn btn-secondary order-reorder-btn"
          onClick={() => onReorder(order.orderId)}
        >
          Reorder All Items
        </button>
      </div>
    </div>
  );
}
