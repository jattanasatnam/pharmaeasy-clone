import React from 'react';
import { USER_PROFILE } from '../../../constants';

export default function ProfileHeroHeader({ theme, onToggleTheme, onOrderMedicines }) {
  return (
    <div className="profile-hero-card">
      <div className="user-identity">
        <div className="user-avatar-badge">{USER_PROFILE.initials}</div>
        <div>
          <div className="user-name-row">
            <h1 className="user-name-title">{USER_PROFILE.name}</h1>
            <span className="badge-tag badge-teal">{USER_PROFILE.tier}</span>
          </div>
          <p className="user-contact-info">
            📞 {USER_PROFILE.phone} &middot; ✉️ {USER_PROFILE.email}
          </p>
          <p className="user-address-info">
            📍 {USER_PROFILE.address}
          </p>
        </div>
      </div>

      <div className="profile-hero-actions">
        <button
          type="button"
          className="btn btn-outline profile-hero-btn"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? '☀️ Light Theme' : '🌙 Dark Theme'}
        </button>
        <button
          type="button"
          className="btn btn-primary profile-hero-btn"
          onClick={onOrderMedicines}
        >
          Order Medicines
        </button>
      </div>
    </div>
  );
}
