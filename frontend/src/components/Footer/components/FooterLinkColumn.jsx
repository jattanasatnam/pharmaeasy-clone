import React from 'react';

export default function FooterLinkColumn({ title, links, onLinkClick }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              className="footer-link-btn"
              onClick={() => onLinkClick(item)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
