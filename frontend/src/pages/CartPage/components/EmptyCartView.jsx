import React from 'react';
import { MEDICINES_DATA } from '../../../data';

export default function EmptyCartView({ onBrowseMedicines, onViewWishlist, onAddToCart }) {
  const popularItems = MEDICINES_DATA.slice(0, 3);

  return (
    <div className="page-container empty-cart-page">
      <div className="empty-cart-box">
        <div className="empty-cart-icon">🛍️</div>
        <h2 className="empty-cart-title">Your Shopping Bag is Empty</h2>
        <p className="empty-cart-desc">
          Looks like you haven't added any prescription medications or healthcare supplements to your bag yet.
        </p>
        <div className="empty-cart-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={onBrowseMedicines}>
            Browse Medicines
          </button>
          <button type="button" className="btn btn-secondary btn-lg" onClick={onViewWishlist}>
            View Saved Wishlist
          </button>
        </div>

        <div className="empty-cart-popular">
          <h3 className="empty-cart-popular-title">
            Popular Healthcare Essentials
          </h3>
          <div className="empty-cart-popular-grid">
            {popularItems.map((med) => (
              <div key={med.id} className="empty-cart-popular-card">
                <img
                  src={med.image}
                  alt={med.name}
                  className="empty-cart-popular-img"
                />
                <div className="empty-cart-popular-info">
                  <h4 className="empty-cart-popular-name">{med.name}</h4>
                  <p className="empty-cart-popular-price">${med.price.toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary empty-cart-popular-btn"
                  onClick={() => onAddToCart(med.id, 1)}
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
