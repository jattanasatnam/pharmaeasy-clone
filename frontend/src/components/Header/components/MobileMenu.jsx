import React from 'react';
import { NAV_ITEMS } from '../../../constants';

export default function MobileMenu({ isOpen, activePage, cartItemsCount, onNavigate }) {
  if (!isOpen) return null;

  return (
    <div className="mobile-menu-dropdown">
      {NAV_ITEMS.map((item) => {
        const label = item.mobileLabelPrefix
          ? `${item.mobileLabelPrefix} (${cartItemsCount})`
          : item.mobileLabel;

        return (
          <button
            key={item.id}
            type="button"
            className={`nav-link mobile-nav-link ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
