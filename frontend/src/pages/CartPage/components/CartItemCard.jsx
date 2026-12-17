import React from 'react';
import { QuantitySelector } from '../../../components';

export default function CartItemCard({ item, onNavigateDetails, onUpdateQty, onRemove }) {
  return (
    <div className="cart-item-card">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-img"
        onClick={() => onNavigateDetails(item.id)}
      />

      <div className="cart-item-info-col">
        <div className="cart-item-badges">
          <span className="badge-tag badge-teal cart-item-badge">
            {item.category}
          </span>
          {item.prescriptionRequired === 'Yes' && (
            <span className="badge-tag badge-amber cart-item-badge">
              Rx
            </span>
          )}
        </div>
        <h4
          className="cart-item-name"
          onClick={() => onNavigateDetails(item.id)}
        >
          {item.name}
        </h4>
        <p className="cart-item-meta">
          ${item.price.toFixed(2)} each &middot; {item.brand}
        </p>
      </div>

      <div className="cart-item-controls-col">
        <QuantitySelector
          value={item.qty}
          onDecrease={() => onUpdateQty(item.id, item.qty - 1)}
          onIncrease={() => onUpdateQty(item.id, item.qty + 1)}
        />

        <strong className="cart-item-subtotal">
          ${(item.price * item.qty).toFixed(2)}
        </strong>

        <button
          type="button"
          className="cart-item-remove-btn"
          onClick={() => onRemove(item.id)}
          title="Remove item"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
