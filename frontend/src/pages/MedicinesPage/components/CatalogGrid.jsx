import React from 'react';
import { ProductCard } from '../../../components';
import CatalogEmptyState from './CatalogEmptyState';

export default function CatalogGrid({ medicines, onReset }) {
  if (medicines.length === 0) {
    return <CatalogEmptyState onReset={onReset} />;
  }

  return (
    <div className="product-grid">
      {medicines.map((med) => (
        <ProductCard key={med.id} medicine={med} />
      ))}
    </div>
  );
}
