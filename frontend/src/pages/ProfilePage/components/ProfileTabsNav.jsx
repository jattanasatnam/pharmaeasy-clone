import React from 'react';

export default function ProfileTabsNav({
  activeTab,
  onTabChange,
  ordersCount,
  wishlistCount,
  prescriptionsCount
}) {
  const tabs = [
    { id: 'orders', label: `📦 Orders & Live Tracking (${ordersCount})` },
    { id: 'wishlist', label: `♥ Saved Wishlist (${wishlistCount})` },
    { id: 'prescriptions', label: `📄 Prescriptions (${prescriptionsCount})` },
    { id: 'settings', label: '⚙️ Account Preferences' }
  ];

  return (
    <div className="profile-tabs-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`btn profile-tab-btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
