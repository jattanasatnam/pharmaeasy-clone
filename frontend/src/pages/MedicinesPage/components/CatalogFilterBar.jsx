import React from 'react';
import { CATEGORIES_DATA } from '../../../data';

export default function CatalogFilterBar({
  categoryFilter,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  priceRange,
  onPriceRangeChange,
  prescriptionFilter,
  onPrescriptionChange,
  sortOption,
  onSortChange,
  onReset
}) {
  return (
    <div className="catalog-filter-bar">
      <div className="category-pills-row">
        {CATEGORIES_DATA.map((cat) => (
          <button
            key={cat.name}
            type="button"
            className={`cat-pill ${categoryFilter.toLowerCase() === cat.name.toLowerCase() ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat.name)}
          >
            <span>{cat.icon}</span> {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      <div className="filter-controls-row">
        <div className="filter-search-wrap">
          <input
            type="text"
            placeholder="Filter by medicine or symptom..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="form-control catalog-select-control"
          />
        </div>

        <div>
          <select
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
            className="form-control catalog-select-control"
          >
            <option value="all">All Prices</option>
            <option value="under-5">Under $5.00</option>
            <option value="5-7">$5.00 - $7.00</option>
            <option value="above-7">Above $7.00</option>
          </select>
        </div>

        <div>
          <select
            value={prescriptionFilter}
            onChange={(e) => onPrescriptionChange(e.target.value)}
            className="form-control catalog-select-control"
          >
            <option value="all">All Types</option>
            <option value="otc">OTC Only</option>
            <option value="rx">Rx Required</option>
          </select>
        </div>

        <div>
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
            className="form-control catalog-select-control"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn-secondary catalog-reset-btn"
          onClick={onReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
