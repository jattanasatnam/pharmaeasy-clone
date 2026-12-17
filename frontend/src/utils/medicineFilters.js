/**
 * Pure filtering, searching, and recommendation utilities for medicines.
 */

export function searchMedicines(medicines, query, limit = 5) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  return medicines
    .filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

export function filterAndSortMedicines(
  medicines,
  { categoryFilter, prescriptionFilter, searchQuery, priceRange, sortOption }
) {
  let result = [...medicines];

  if (categoryFilter && categoryFilter.toLowerCase() !== 'all') {
    result = result.filter(
      (m) => m.category.toLowerCase() === categoryFilter.toLowerCase()
    );
  }

  if (prescriptionFilter === 'otc') {
    result = result.filter((m) => m.prescriptionRequired === 'No');
  } else if (prescriptionFilter === 'rx') {
    result = result.filter((m) => m.prescriptionRequired === 'Yes');
  }

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    result = result.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
    );
  }

  if (priceRange === 'under-5') {
    result = result.filter((m) => m.price < 5.0);
  } else if (priceRange === '5-7') {
    result = result.filter((m) => m.price >= 5.0 && m.price <= 7.0);
  } else if (priceRange === 'above-7') {
    result = result.filter((m) => m.price > 7.0);
  }

  if (sortOption === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sortOption === 'name-asc') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}

export function getRelatedMedicines(medicines, currentMedicine, limit = 3) {
  return medicines
    .filter(
      (m) =>
        m.id !== currentMedicine.id &&
        (m.category === currentMedicine.category || m.id < 5)
    )
    .slice(0, limit);
}

export function getCrossSellMedicines(medicines, cart, limit = 3) {
  return medicines
    .filter((m) => !cart.some((item) => item.id === m.id))
    .slice(0, limit);
}
