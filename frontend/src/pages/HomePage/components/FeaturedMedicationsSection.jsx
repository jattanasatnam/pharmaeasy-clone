import React from 'react';
import { useApp } from '../../../context';
import { MEDICINES_DATA } from '../../../data';
import { ProductCard } from '../../../components';

export default function FeaturedMedicationsSection() {
  const { navigateTo } = useApp();
  const featured = MEDICINES_DATA.slice(0, 4);

  return (
    <section className="section-wrap section-wrap--compact-top">
      <div className="section-heading-bar">
        <div>
          <h2 className="section-title">Featured Medications</h2>
          <p className="section-desc">Top doctor-recommended remedies and high-potency daily supplements</p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => navigateTo('medicines', null, 'All')}
        >
          Browse Full Catalog &rarr;
        </button>
      </div>

      <div className="product-grid" id="featuredProductsGrid">
        {featured.map((med) => (
          <ProductCard key={med.id} medicine={med} />
        ))}
      </div>
    </section>
  );
}
