import React from 'react';

const TRUST_GUARANTEES = [
  { icon: '🛡️', label: '100% Genuine' },
  { icon: '❄️', label: 'Cold Chain Care' },
  { icon: '⚡', label: '2-Hour Dispatch' }
];

export default function DetailsMediaColumn({ medicine, wishlisted, onToggleWishlist }) {
  return (
    <div className="details-media-col">
      <div className="details-main-img-box">
        <img src={medicine.image} alt={medicine.name} />
        {medicine.discountPercent > 0 && (
          <span className="discount-pill details-discount-pill">
            {medicine.discountPercent}% OFF
          </span>
        )}
        <button
          type="button"
          className={`wish-toggle-btn details-wish-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => onToggleWishlist(medicine.id)}
          title={wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="details-trust-grid">
        {TRUST_GUARANTEES.map((item) => (
          <div key={item.label}>
            <div className="details-trust-icon">{item.icon}</div>
            <strong>{item.label}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
