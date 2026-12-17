import { useState, useCallback } from 'react';

/**
 * Manages active page view, selected product/category, drawers, and mobile menu state.
 */
export function useNavigation() {
  const [activePage, setActivePage] = useState('home');
  const [selectedMedicineId, setSelectedMedicineId] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateTo = useCallback((page, medicineId = null, category = null) => {
    setActivePage(page);
    if (medicineId !== null) setSelectedMedicineId(Number(medicineId));
    if (category !== null) setCategoryFilter(category);
    setIsCartDrawerOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    activePage,
    setActivePage,
    navigateTo,
    selectedMedicineId,
    setSelectedMedicineId,
    categoryFilter,
    setCategoryFilter,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    searchQuery,
    setSearchQuery
  };
}
