import React from 'react';
import { EmptyState } from '../../../../components';
import WishlistItemCard from './WishlistItemCard';

export default function WishlistTab({
  wishlist,
  onMoveAllToCart,
  onBrowseMedicines,
  onNavigateDetails,
  onMoveItemToCart,
  onRemoveWishlist
}) {
  return (
    <div>
      <div className="wishlist-header">
        <h3 className="wishlist-heading">Saved Healthcare Items ({wishlist.length})</h3>
        {wishlist.length > 0 && (
          <button
            type="button"
            className="btn btn-primary wishlist-move-all-btn"
            onClick={onMoveAllToCart}
          >
            Move All to Shopping Bag
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <EmptyState
          icon="♥"
          title="Your Wishlist is Empty"
          description="Tap the heart icon on any medicine or supplement to save it for quick reordering."
          actionLabel="Browse Medicines"
          onAction={onBrowseMedicines}
        />
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <WishlistItemCard
              key={item.id}
              item={item}
              onNavigateDetails={onNavigateDetails}
              onMoveItemToCart={onMoveItemToCart}
              onRemoveWishlist={onRemoveWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
