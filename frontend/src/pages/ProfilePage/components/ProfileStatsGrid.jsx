import React from 'react';

export default function ProfileStatsGrid({
  cartItemsCount,
  wishlistCount,
  ordersCount,
  prescriptionsCount
}) {
  const stats = [
    { value: cartItemsCount, label: '🛒 Items in Active Bag', modifier: 'primary' },
    { value: wishlistCount, label: '♥ Saved Wishlist', modifier: 'primary' },
    { value: ordersCount, label: '📦 Orders Placed', modifier: 'primary' },
    { value: prescriptionsCount, label: '📄 Verified Prescriptions', modifier: 'success' }
  ];

  return (
    <div className="profile-stats-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card">
          <div className={`stat-card-value stat-card-value--${stat.modifier}`}>
            {stat.value}
          </div>
          <div className="stat-card-label">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
