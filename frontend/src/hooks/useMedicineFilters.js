import { useState, useMemo, useCallback } from 'react';
import { MEDICINES_DATA } from '../data';
import { filterAndSortMedicines } from '../utils';

/**
 * Manages catalog filter/sort state and produces the filtered medicine list.
 */
export function useMedicineFilters(categoryFilter, setCategoryFilter) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sortOption, setSortOption] = useState('default');
  const [prescriptionFilter, setPrescriptionFilter] = useState('all');

  const filteredMedicines = useMemo(
    () =>
      filterAndSortMedicines(MEDICINES_DATA, {
        categoryFilter,
        prescriptionFilter,
        searchQuery,
        priceRange,
        sortOption
      }),
    [categoryFilter, prescriptionFilter, searchQuery, priceRange, sortOption]
  );

  const resetFilters = useCallback(() => {
    setCategoryFilter('All');
    setSearchQuery('');
    setPriceRange('all');
    setSortOption('default');
    setPrescriptionFilter('all');
  }, [setCategoryFilter]);

  return {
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
  };
}
