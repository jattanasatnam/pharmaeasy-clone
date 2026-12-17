import React from 'react';
import { QuantitySelector } from '../../common';

export default function MiniCartItem({ item, onViewDetails, onUpdateQty, onRemove }) {
  return (
    <div className="drawer-item-card">
      <img
        src={item.image}
        alt={item.name}
        className="drawer-item-img"
        onClick={() => onViewDetails(item.id)}
      />
      <div className="drawer-item-details">
        <h4 className="drawer-item-name" onClick={() => onViewDetails(item.id)}>
          {item.name}
        </h4>
        <p className="drawer-item-price">
          ${(item.price * item.qty).toFixed(2)}{' '}
          <span className="drawer-item-unit-price">
            (${item.price.toFixed(2)} each)
          </span>
        </p>
        <div className="drawer-item-actions-row">
          <QuantitySelector
            value={item.qty}
            onDecrease={() => onUpdateQty(item.id, item.qty - 1)}
            onIncrease={() => onUpdateQty(item.id, item.qty + 1)}
          />
          <button
            type="button"
            className="drawer-item-remove"
            onClick={() => onRemove(item.id)}
            aria-label="Remove item"
            title="Remove"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
