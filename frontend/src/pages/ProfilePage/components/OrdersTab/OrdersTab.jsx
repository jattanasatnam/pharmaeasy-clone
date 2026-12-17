import React from 'react';
import { EmptyState } from '../../../../components';
import OrderCard from './OrderCard';

export default function OrdersTab({ orders, onBrowseMedicines, onReorder }) {
  if (orders.length === 0) {
    return (
      <EmptyState
        icon="📦"
        title="No Orders Yet"
        description="When you order medications or healthcare items, track their preparation and express delivery here."
        actionLabel="Browse Medications"
        onAction={onBrowseMedicines}
      />
    );
  }

  return (
    <div className="orders-list">
      {orders.map((order) => (
        <OrderCard key={order.orderId} order={order} onReorder={onReorder} />
      ))}
    </div>
  );
}
