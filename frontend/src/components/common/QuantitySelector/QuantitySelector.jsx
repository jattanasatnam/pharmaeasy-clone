import React from 'react';
import './QuantitySelector.css';

export default function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  disableDecrease = false,
  size = 'md',
  className = ''
}) {
  return (
    <div className={`qty-controls qty-controls--${size} ${className}`.trim()}>
      <button
        type="button"
        className="qty-btn"
        onClick={onDecrease}
        disabled={disableDecrease}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="qty-val">{value}</span>
      <button
        type="button"
        className="qty-btn"
        onClick={onIncrease}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
