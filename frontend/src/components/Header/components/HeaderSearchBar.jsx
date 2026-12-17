import React from 'react';
import LiveSearchDropdown from './LiveSearchDropdown';

export default function HeaderSearchBar({
  searchWrapperRef,
  searchInputRef,
  searchVal,
  isSearchOpen,
  onSearchChange,
  onFocus,
  onCloseDropdown
}) {
  return (
    <div className="header-search" ref={searchWrapperRef}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={searchInputRef}
          type="text"
          id="globalSearchInput"
          placeholder="Search medicines, vitamins, brands..."
          autoComplete="off"
          value={searchVal}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={onFocus}
          aria-label="Search medicines"
        />
        <span className="search-shortcut">Ctrl+K</span>
      </div>

      <LiveSearchDropdown
        query={searchVal}
        isOpen={isSearchOpen}
        onClose={onCloseDropdown}
      />
    </div>
  );
}
