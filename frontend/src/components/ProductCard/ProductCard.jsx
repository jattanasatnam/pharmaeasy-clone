import React from 'react';
import { useApp } from '../../context';
import './ProductCard.css';

export default function ProductCard({ medicine }) {
  const { addToCart, isInWishlist, toggleWishlist, navigateTo } = useApp();
  const wishlisted = isInWishlist(medicine.id);

  return (
    <div className="product-card" data-id={medicine.id}>
      <div className="product-card-img-wrap">
        <img
          src={medicine.image}
          alt={medicine.name}
          loading="lazy"
          className="product-card-img"
          onClick={() => navigateTo('details', medicine.id)}
        />
        {medicine.discountPercent > 0 && (
          <span className="discount-pill">{medicine.discountPercent}% OFF</span>
        )}
        <button
          type="button"
          className={`wish-toggle-btn ${wishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(medicine.id);
          }}
          title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-card-meta-row">
        <span className="badge-tag badge-teal">{medicine.category}</span>
        {medicine.prescriptionRequired === 'Yes' ? (
          <span className="badge-tag badge-amber">Rx Required</span>
        ) : (
          <span className="badge-tag badge-green">OTC</span>
        )}
      </div>

      <h3 className="product-title">
        <a
          href={`#details-${medicine.id}`}
          onClick={(e) => {
            e.preventDefault();
            navigateTo('details', medicine.id);
          }}
        >
          {medicine.name}
        </a>
      </h3>

      <p className="product-card-brand">{medicine.brand}</p>

      <div className="product-rating">
        <span>★</span> <strong>{medicine.rating}</strong>{' '}
        <span className="product-reviews-count">({medicine.reviewsCount} reviews)</span>
      </div>

      <div className="product-footer">
        <div>
          <span className="current-price product-card-price">
            ${medicine.price.toFixed(2)}
          </span>
          {medicine.originalPrice && (
            <span className="original-price product-card-original-price">
              ${medicine.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-secondary product-card-btn-view"
            onClick={() => navigateTo('details', medicine.id)}
          >
            View
          </button>
          <button
            type="button"
            className="btn btn-primary btn-add-cart product-card-btn-add"
            onClick={() => addToCart(medicine.id, 1)}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
