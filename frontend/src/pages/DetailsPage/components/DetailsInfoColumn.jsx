import React from 'react';
import { QuantitySelector } from '../../../components';

export default function DetailsInfoColumn({
  medicine,
  qty,
  onDecreaseQty,
  onIncreaseQty,
  wishlisted,
  onAddToCart,
  onBuyNow,
  onToggleWishlist
}) {
  return (
    <div className="details-info-col">
      <div className="details-badges-row">
        <span className="badge-tag badge-teal">{medicine.category}</span>
        {medicine.prescriptionRequired === 'Yes' ? (
          <span className="badge-tag badge-amber">Prescription Required</span>
        ) : (
          <span className="badge-tag badge-green">Over-the-Counter (OTC)</span>
        )}
        <span className="badge-tag badge-teal">Stock: {medicine.stockCount} units</span>
      </div>

      <p className="product-meta-brand">{medicine.brand} &middot; {medicine.genericName}</p>
      <h1 className="product-detail-title">{medicine.name}</h1>

      <div className="product-rating details-rating">
        <span>★</span> <strong>{medicine.rating}</strong>{' '}
        <span className="details-reviews-count">
          ({medicine.reviewsCount} verified pharmacy patient reviews)
        </span>
      </div>

      <div className="product-detail-pricing">
        <span className="details-current-price">
          ${medicine.price.toFixed(2)}
        </span>
        {medicine.originalPrice && (
          <span className="details-original-price">
            ${medicine.originalPrice.toFixed(2)}
          </span>
        )}
        {medicine.originalPrice && (
          <span className="details-save-badge">
            Save ${(medicine.originalPrice - medicine.price).toFixed(2)}
          </span>
        )}
      </div>

      <p className="details-description">
        {medicine.description}
      </p>

      {medicine.highlights && medicine.highlights.length > 0 && (
        <div className="details-highlights-wrap">
          <h4 className="details-highlights-title">
            Key Therapeutic Benefits:
          </h4>
          <ul className="details-highlights-list">
            {medicine.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="details-purchase-box">
        <div className="details-qty-row">
          <span className="details-qty-label">
            Quantity:
          </span>
          <QuantitySelector
            size="lg"
            value={qty}
            onDecrease={onDecreaseQty}
            onIncrease={onIncreaseQty}
            disableDecrease={qty <= 1}
          />
          <span className="details-subtotal-hint">
            Subtotal: <strong>${(medicine.price * qty).toFixed(2)}</strong>
          </span>
        </div>

        <div className="details-cta-row">
          <button
            type="button"
            className="btn btn-primary btn-lg details-cta-btn"
            onClick={onAddToCart}
          >
            + Add to Shopping Bag
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-lg details-cta-btn"
            onClick={onBuyNow}
          >
            ⚡ Buy Now with 1-Click
          </button>
          <button
            type="button"
            className={`btn btn-outline btn-lg ${wishlisted ? 'active' : ''}`}
            onClick={() => onToggleWishlist(medicine.id)}
            title="Save to Wishlist"
          >
            {wishlisted ? '♥ Saved' : '♡ Wishlist'}
          </button>
        </div>
      </div>
    </div>
  );
}
