import React from 'react';
import { STATIC_PREFERENCES } from '../../../constants';

export default function SettingsTab({ theme, onToggleTheme }) {
  return (
    <div className="settings-card">
      <h3 className="settings-heading">
        Delivery &amp; Healthcare Preferences
      </h3>

      <div className="settings-list">
        {STATIC_PREFERENCES.map((pref) => (
          <div key={pref.title} className="settings-row">
            <div>
              <strong>{pref.title}</strong>
              <p className="settings-row-desc">{pref.description}</p>
            </div>
            <span className={`badge-tag ${pref.badgeClass}`}>{pref.badge}</span>
          </div>
        ))}

        <div className="settings-theme-row">
          <div>
            <strong>App Theme Appearance</strong>
            <p className="settings-row-desc">
              Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary settings-theme-btn"
            onClick={onToggleTheme}
          >
            Toggle Theme
          </button>
        </div>
      </div>
    </div>
  );
}
