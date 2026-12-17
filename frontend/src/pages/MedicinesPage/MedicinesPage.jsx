import React from 'react';
import { useApp } from '../../context';
import { MEDICINES_DATA } from '../../data';
import { useMedicineFilters } from '../../hooks';
import {
  CatalogHeader,
  CatalogFilterBar,
  CatalogResultsBar,
  CatalogGrid
} from './components';
import './MedicinesPage.css';

export default function MedicinesPage() {
  const { categoryFilter, setCategoryFilter } = useApp();
  const {
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    sortOption,
    setSortOption,
    prescriptionFilter,
    setPrescriptionFilter,
    filteredMedicines,
    resetFilters
  } = useMedicineFilters(categoryFilter, setCategoryFilter);

  return (
    <div className="page-container">
      <CatalogHeader />

      <CatalogFilterBar
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        prescriptionFilter={prescriptionFilter}
        onPrescriptionChange={setPrescriptionFilter}
        sortOption={sortOption}
        onSortChange={setSortOption}
        onReset={resetFilters}
      />

      <CatalogResultsBar
        filteredCount={filteredMedicines.length}
        totalCount={MEDICINES_DATA.length}
        categoryFilter={categoryFilter}
      />

      <CatalogGrid medicines={filteredMedicines} onReset={resetFilters} />
    </div>
  );
}
