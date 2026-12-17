import React from 'react';
import { ProductCard } from '../../../components';

export default function RelatedProductsSection({ medicines }) {
  if (!medicines || medicines.length === 0) return null;

  return (
    <section className="details-related-section">
      <div className="section-heading-bar">
        <div>
          <h2 className="section-title">Similar &amp; Recommended Products</h2>
          <p className="section-desc">Patients who viewed this medicine also purchased</p>
        </div>
      </div>
      <div className="product-grid">
        {medicines.map((rel) => (
          <ProductCard key={rel.id} medicine={rel} />
        ))}
      </div>
    </section>
  );
}
