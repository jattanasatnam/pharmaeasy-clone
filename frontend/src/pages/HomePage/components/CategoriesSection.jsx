import React from 'react';
import { useApp } from '../../../context';
import { HOME_CATEGORIES } from '../../../constants';

export default function CategoriesSection() {
  const { navigateTo } = useApp();

  return (
    <section className="section-wrap">
      <div className="section-heading-bar">
        <div>
          <h2 className="section-title">Explore Healthcare Categories</h2>
          <p className="section-desc">Carefully organized for your wellness and clinical prescription needs</p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => navigateTo('medicines', null, 'All')}
        >
          View All &rarr;
        </button>
      </div>

      <div className="categories-grid">
        {HOME_CATEGORIES.map((cat) => (
          <div
            key={cat.name}
            className="category-card"
            onClick={() => navigateTo('medicines', null, cat.name)}
            role="button"
            tabIndex={0}
          >
            <span className="cat-icon">{cat.icon}</span>
            <div className="cat-name">{cat.label}</div>
            <div className="cat-count">{cat.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
