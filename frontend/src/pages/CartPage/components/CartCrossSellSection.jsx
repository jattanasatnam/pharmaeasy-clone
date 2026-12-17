import React from 'react';

export default function CartCrossSellSection({ items, onAddToCart }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="cart-cross-sell-card">
      <h3 className="cart-cross-sell-title">
        <span>✨</span> Frequently Added with Your Order
      </h3>
      <div className="cart-cross-sell-grid">
        {items.map((item) => (
          <div key={item.id} className="cart-cross-sell-item">
            <div className="cart-cross-sell-item-head">
              <img
                src={item.image}
                alt={item.name}
                className="cart-cross-sell-img"
              />
              <div>
                <h4 className="cart-cross-sell-name">{item.name}</h4>
                <span className="cart-cross-sell-price">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-block cart-cross-sell-btn"
              onClick={() => onAddToCart(item.id, 1)}
            >
              + Add to Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
