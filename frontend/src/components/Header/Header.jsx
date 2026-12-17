import React, { useState, useRef, useCallback } from 'react';
import { useApp } from '../../context';
import { useClickOutside, useKeyboardShortcut } from '../../hooks';
import { BrandLogo } from '../common';
import {
  AnnouncementBar,
  HeaderSearchBar,
  DesktopNav,
  HeaderActions,
  MobileMenu
} from './components';
import './Header.css';

export default function Header() {
  const {
    theme,
    toggleTheme,
    cartCalculations,
    wishlist,
    activePage,
    navigateTo,
    setIsCartDrawerOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    applyPromoCode,
    showToast
  } = useApp();

  const [searchVal, setSearchVal] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef(null);
  const searchWrapperRef = useRef(null);

  const handleFocusSearch = useCallback(() => {
    searchInputRef.current?.focus();
  }, []);

  const handleCloseSearchDropdown = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  useKeyboardShortcut({
    onFocusSearch: handleFocusSearch,
    onEscape: handleCloseSearchDropdown
  });

  useClickOutside(searchWrapperRef, handleCloseSearchDropdown);

  const handleApplyWelcomePromo = () => {
    applyPromoCode('WELCOME15');
    showToast('Promo Code Applied', 'Coupon WELCOME15 applied for 15% OFF!', 'success');
  };

  return (
    <header className="site-header" id="site-header">
      <AnnouncementBar
        onApplyWelcomePromo={handleApplyWelcomePromo}
        onTrackOrder={() => navigateTo('profile')}
      />

      <div className="header-container">
        <BrandLogo
          asLink
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
        />

        <HeaderSearchBar
          searchWrapperRef={searchWrapperRef}
          searchInputRef={searchInputRef}
          searchVal={searchVal}
          isSearchOpen={isSearchOpen}
          onSearchChange={(val) => {
            setSearchVal(val);
            setIsSearchOpen(true);
          }}
          onFocus={() => setIsSearchOpen(true)}
          onCloseDropdown={() => {
            setIsSearchOpen(false);
            setSearchVal('');
          }}
        />

        <DesktopNav activePage={activePage} onNavigate={navigateTo} />

        <HeaderActions
          theme={theme}
          onToggleTheme={toggleTheme}
          wishlistCount={wishlist.length}
          cartItemsCount={cartCalculations.totalItems}
          isMobileMenuOpen={isMobileMenuOpen}
          onNavigateWishlist={() => navigateTo('profile')}
          onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        activePage={activePage}
        cartItemsCount={cartCalculations.totalItems}
        onNavigate={navigateTo}
      />
    </header>
  );
}
