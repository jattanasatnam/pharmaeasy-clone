import React from 'react';
import { EmptyState } from '../../../components';

export default function CatalogEmptyState({ onReset }) {
  return (
    <EmptyState
      variant="catalog"
      icon="🔍"
      title="No Medications Found"
      description="We couldn't find any products matching your current search or filter combination."
      actionLabel="Clear All Filters"
      onAction={onReset}
    />
  );
}
