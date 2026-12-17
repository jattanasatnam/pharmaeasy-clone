import React from 'react';

export default function WishlistItemCard({
  item,
  onNavigateDetails,
  onMoveItemToCart,
  onRemoveWishlist
}) {
  return (
    <div className="wishlist-card">
      <div className="wishlist-card-body">
        <img
          src={item.image}
          alt={item.name}
          className="wishlist-card-img"
          onClick={() => onNavigateDetails(item.id)}
        />
        <div className="wishlist-card-info">
          <span className="badge-tag badge-teal wishlist-card-category">
            {item.category}
          </span>
          <h4
            className="wishlist-card-title"
            onClick={() => onNavigateDetails(item.id)}
          >
            {item.name}
          </h4>
          <p className="wishlist-card-price">${item.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="wishlist-card-actions">
        <button
          type="button"
          className="btn btn-primary wishlist-move-btn"
          onClick={() => onMoveItemToCart(item.id)}
        >
          + Move to Bag
        </button>
        <button
          type="button"
          className="btn btn-secondary wishlist-remove-btn"
          onClick={() => onRemoveWishlist(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
