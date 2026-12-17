import React, { useState } from 'react';
import { useApp } from '../../context';
import { MEDICINES_DATA } from '../../data';
import { getRelatedMedicines } from '../../utils';
import {
  DetailsBreadcrumb,
  DetailsMediaColumn,
  DetailsInfoColumn,
  DetailsSpecsTabs,
  RelatedProductsSection
} from './components';
import './DetailsPage.css';

export default function DetailsPage() {
  const {
    selectedMedicineId,
    addToCart,
    isInWishlist,
    toggleWishlist,
    navigateTo,
    setIsCartDrawerOpen
  } = useApp();

  const [qty, setQty] = useState(1);

  const medicine =
    MEDICINES_DATA.find((m) => m.id === selectedMedicineId) || MEDICINES_DATA[0];

  const wishlisted = isInWishlist(medicine.id);
  const relatedMedicines = getRelatedMedicines(MEDICINES_DATA, medicine, 3);

  const handleBuyNow = () => {
    addToCart(medicine.id, qty, true);
    navigateTo('cart');
  };

  const handleAddToCart = () => {
    addToCart(medicine.id, qty, true);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="page-container">
      <DetailsBreadcrumb category={medicine.category} medicineName={medicine.name} />

      <div className="details-wrapper">
        <DetailsMediaColumn
          medicine={medicine}
          wishlisted={wishlisted}
          onToggleWishlist={toggleWishlist}
        />

        <DetailsInfoColumn
          medicine={medicine}
          qty={qty}
          onDecreaseQty={() => setQty((prev) => Math.max(1, prev - 1))}
          onIncreaseQty={() => setQty((prev) => Math.min(medicine.stockCount || 99, prev + 1))}
          wishlisted={wishlisted}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onToggleWishlist={toggleWishlist}
        />
      </div>

      <DetailsSpecsTabs medicine={medicine} />

      <RelatedProductsSection medicines={relatedMedicines} />
    </div>
  );
}
