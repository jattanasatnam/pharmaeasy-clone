import React, { useState } from 'react';
import { useApp } from '../../context';
import { MEDICINES_DATA } from '../../data';
import { useCheckoutForm } from '../../hooks';
import { getCrossSellMedicines } from '../../utils';
import { Breadcrumb } from '../../components';
import {
  OrderSuccessReceipt,
  EmptyCartView,
  FreeShippingBanner,
  CartItemCard,
  CartCrossSellSection,
  OrderSummarySidebar,
  CheckoutModal,
  ClearCartModal
} from './components';
import './CartPage.css';

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCalculations,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    placeOrder,
    navigateTo,
    addToCart,
    showToast
  } = useApp();

  const [promoInput, setPromoInput] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  const {
    placedOrder,
    setPlacedOrder,
    handleCheckoutSubmit,
    formState
  } = useCheckoutForm({ placeOrder, showToast });

  const crossSellItems = getCrossSellMedicines(MEDICINES_DATA, cart, 3);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      showToast('Coupon Applied', res.message, 'success');
      setPromoInput('');
    } else {
      showToast('Invalid Coupon', res.message, 'danger');
    }
  };

  if (placedOrder) {
    return (
      <OrderSuccessReceipt
        order={placedOrder}
        onTrackOrder={() => {
          setPlacedOrder(null);
          navigateTo('profile');
        }}
        onContinueShopping={() => {
          setPlacedOrder(null);
          navigateTo('medicines');
        }}
      />
    );
  }

  if (cart.length === 0) {
    return (
      <EmptyCartView
        onBrowseMedicines={() => navigateTo('medicines')}
        onViewWishlist={() => navigateTo('profile')}
        onAddToCart={(id, qty) => addToCart(id, qty)}
      />
    );
  }

  return (
    <div className="page-container">
      <div className="cart-page-header">
        <Breadcrumb
          className="breadcrumb--compact"
          items={[
            { label: 'Home', onClick: () => navigateTo('home') },
            { label: 'Shopping Bag' }
          ]}
        />
        <h1 className="cart-header-title">Your Shopping Bag</h1>
        <p className="cart-header-subtitle">
          Genuine medicines and clinical essentials verified by licensed pharmacists
        </p>
      </div>

      <FreeShippingBanner
        freeShippingQualified={cartCalculations.freeShippingQualified}
        amountToFreeShipping={cartCalculations.amountToFreeShipping}
        freeShippingProgress={cartCalculations.freeShippingProgress}
      />

      <div className="cart-layout">
        <section className="cart-items-section">
          <div className="cart-section-toolbar">
            <h3 className="cart-toolbar-title">
              Items in Bag ({cartCalculations.totalItems})
            </h3>
            <button
              type="button"
              className="btn btn-danger-outline cart-clear-btn"
              onClick={() => setIsClearModalOpen(true)}
            >
              Clear Entire Bag
            </button>
          </div>

          <div className="cart-items-list">
            {cart.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onNavigateDetails={(id) => navigateTo('details', id)}
                onUpdateQty={updateCartQty}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <CartCrossSellSection
            items={crossSellItems}
            onAddToCart={(id, qty) => addToCart(id, qty)}
          />
        </section>

        <OrderSummarySidebar
          promoInput={promoInput}
          onPromoInputChange={setPromoInput}
          onApplyPromo={handleApplyPromo}
          onQuickApplyPromo={applyPromoCode}
          appliedPromo={appliedPromo}
          onRemovePromo={removePromoCode}
          calculations={cartCalculations}
          onOpenCheckout={() => setIsCheckoutOpen(true)}
        />
      </div>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckoutSubmit}
        grandTotal={cartCalculations.grandTotal}
        formState={formState}
      />

      <ClearCartModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        onConfirmClear={() => {
          clearCart();
          setIsClearModalOpen(false);
          showToast('Cart Cleared', 'All items have been removed from your bag.', 'info');
        }}
      />
    </div>
  );
}
