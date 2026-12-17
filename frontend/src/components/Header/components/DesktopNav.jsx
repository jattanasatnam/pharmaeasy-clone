import React from 'react';
import { NAV_ITEMS } from '../../../constants';

export default function DesktopNav({ activePage, onNavigate }) {
  return (
    <nav className="nav-links" aria-label="Primary Navigation">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`nav-link nav-link-btn ${activePage === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
