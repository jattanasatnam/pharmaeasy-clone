import React from 'react';

export default function CatalogResultsBar({ filteredCount, totalCount, categoryFilter }) {
  return (
    <div className="catalog-results-bar">
      <span className="catalog-results-count">
        Showing {filteredCount} of {totalCount} products
      </span>
      {categoryFilter !== 'All' && (
        <span className="badge-tag badge-teal">
          Category: {categoryFilter}
        </span>
      )}
    </div>
  );
}
