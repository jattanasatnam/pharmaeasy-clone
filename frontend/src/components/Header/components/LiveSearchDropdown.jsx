import React, { useMemo } from 'react';
import { MEDICINES_DATA } from '../../../data';
import { useApp } from '../../../context';
import { searchMedicines } from '../../../utils';

export default function LiveSearchDropdown({ query, isOpen, onClose }) {
  const { navigateTo } = useApp();

  const filtered = useMemo(() => searchMedicines(MEDICINES_DATA, query, 5), [query]);

  if (!isOpen || !query || query.trim().length < 2) return null;

  return (
    <div className="live-search-dropdown active">
      {filtered.length === 0 ? (
        <div className="live-search-empty">
          No medicines found matching "{query}"
        </div>
      ) : (
        filtered.map((med) => (
          <div
            key={med.id}
            className="search-result-item"
            onClick={() => {
              navigateTo('details', med.id);
              onClose();
            }}
          >
            <img src={med.image} alt={med.name} />
            <div className="search-result-info">
              <h4>{med.name}</h4>
              <p>
                ${med.price.toFixed(2)} &middot;{' '}
                <span className="search-result-category">{med.category}</span>
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
