import React, { useState } from 'react';
import { useApp } from '../../context';
import { usePrescriptions } from '../../hooks';
import {
  ProfileHeroHeader,
  ProfileStatsGrid,
  ProfileTabsNav,
  OrdersTab,
  WishlistTab,
  PrescriptionsTab,
  SettingsTab
} from './components';
import './ProfilePage.css';

export default function ProfilePage() {
  const {
    orders,
    wishlist,
    cartCalculations,
    addToCart,
    toggleWishlist,
    moveAllWishlistToCart,
    reorder,
    navigateTo,
    theme,
    toggleTheme,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('orders');
  const {
    prescriptions,
    uploadDoctorName,
    setUploadDoctorName,
    setUploadFileName,
    handleUploadPrescription
  } = usePrescriptions(showToast);

  return (
    <div className="page-container">
      <ProfileHeroHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onOrderMedicines={() => navigateTo('medicines')}
      />

      <ProfileStatsGrid
        cartItemsCount={cartCalculations.totalItems}
        wishlistCount={wishlist.length}
        ordersCount={orders.length}
        prescriptionsCount={prescriptions.length}
      />

      <ProfileTabsNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        ordersCount={orders.length}
        wishlistCount={wishlist.length}
        prescriptionsCount={prescriptions.length}
      />

      {activeTab === 'orders' && (
        <OrdersTab
          orders={orders}
          onBrowseMedicines={() => navigateTo('medicines')}
          onReorder={reorder}
        />
      )}

      {activeTab === 'wishlist' && (
        <WishlistTab
          wishlist={wishlist}
          onMoveAllToCart={moveAllWishlistToCart}
          onBrowseMedicines={() => navigateTo('medicines')}
          onNavigateDetails={(id) => navigateTo('details', id)}
          onMoveItemToCart={(id) => {
            addToCart(id, 1);
            toggleWishlist(id);
          }}
          onRemoveWishlist={toggleWishlist}
        />
      )}

      {activeTab === 'prescriptions' && (
        <PrescriptionsTab
          prescriptions={prescriptions}
          uploadDoctorName={uploadDoctorName}
          onDoctorNameChange={setUploadDoctorName}
          onFileNameChange={setUploadFileName}
          onUploadPrescription={handleUploadPrescription}
        />
      )}

      {activeTab === 'settings' && (
        <SettingsTab theme={theme} onToggleTheme={toggleTheme} />
      )}
    </div>
  );
}
