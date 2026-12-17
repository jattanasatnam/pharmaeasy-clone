import React from 'react';

export default function HeaderActions({
  theme,
  onToggleTheme,
  wishlistCount,
  cartItemsCount,
  isMobileMenuOpen,
  onNavigateWishlist,
  onOpenCartDrawer,
  onToggleMobileMenu
}) {
  return (
    <div className="header-actions">
      <button
        type="button"
        className="btn-icon"
        onClick={onToggleTheme}
        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        aria-label="Toggle Theme"
      >
        <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
      </button>

      <button
        type="button"
        className="btn-icon"
        onClick={onNavigateWishlist}
        title="View Saved Wishlist"
        aria-label="Saved Wishlist"
      >
        <span>♡</span>
        {wishlistCount > 0 && (
          <span className="badge-count">{wishlistCount}</span>
        )}
      </button>

      <button
        type="button"
        className="btn-header-cart"
        onClick={onOpenCartDrawer}
        aria-label="Open Shopping Bag"
      >
        <span className="cart-icon">🛒</span>
        <span>Bag</span>
        <span className="cart-badge-pill">{cartItemsCount}</span>
      </button>

      <button
        type="button"
        className="mobile-toggle"
        onClick={onToggleMobileMenu}
        aria-label="Open Mobile Menu"
        aria-expanded={isMobileMenuOpen}
      >
        ☰
      </button>
    </div>
  );
}
