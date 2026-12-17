import React from 'react';
import { useApp } from '../../context';
import { EmptyState, ShippingProgressBar } from '../common';
import { MiniCartItem, MiniCartFooter } from './components';
import './MiniCartDrawer.css';

export default function MiniCartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQty,
    removeFromCart,
    cartCalculations,
    navigateTo
  } = useApp();

  if (!isCartDrawerOpen) return null;

  const {
    subtotal,
    totalItems,
    freeShippingQualified,
    amountToFreeShipping,
    freeShippingProgress
  } = cartCalculations;

  const handleViewDetails = (id) => {
    setIsCartDrawerOpen(false);
    navigateTo('details', id);
  };

  const handleBrowseMedicines = () => {
    setIsCartDrawerOpen(false);
    navigateTo('medicines');
  };

  const handleViewCart = () => {
    setIsCartDrawerOpen(false);
    navigateTo('cart');
  };

  return (
    <>
      <div
        className="drawer-backdrop active"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        className="mini-cart-drawer active"
        role="dialog"
        aria-label="Shopping Cart Drawer"
      >
        <div className="drawer-header">
          <h3>
            <span>🛒</span> Your Shopping Bag (<span>{totalItems}</span>)
          </h3>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close Bag"
          >
            &times;
          </button>
        </div>

        <ShippingProgressBar
          freeShippingQualified={freeShippingQualified}
          amountToFreeShipping={amountToFreeShipping}
          freeShippingProgress={freeShippingProgress}
          variant="drawer"
        />

        <div className="drawer-items-list">
          {cart.length === 0 ? (
            <EmptyState
              variant="drawer"
              icon="🛍️"
              title="Your bag is empty"
              description="Discover our verified medications and wellness products."
            >
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={handleBrowseMedicines}
              >
                Browse Medicines
              </button>
            </EmptyState>
          ) : (
            cart.map((item) => (
              <MiniCartItem
                key={item.id}
                item={item}
                onViewDetails={handleViewDetails}
                onUpdateQty={updateCartQty}
                onRemove={removeFromCart}
              />
            ))
          )}
        </div>

        {cart.length > 0 && (
          <MiniCartFooter
            subtotal={subtotal}
            onViewCart={handleViewCart}
            onContinueShopping={() => setIsCartDrawerOpen(false)}
          />
        )}
      </aside>
    </>
  );
}
