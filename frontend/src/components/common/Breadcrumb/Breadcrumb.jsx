import React from 'react';
import './Breadcrumb.css';

export default function Breadcrumb({ items = [], className = '' }) {
  return (
    <div className={`breadcrumb ${className}`.trim()}>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <span className="breadcrumb-sep">&nbsp;/&nbsp;</span>}
          {item.onClick ? (
            <button type="button" className="breadcrumb-link" onClick={item.onClick}>
              {item.label}
            </button>
          ) : (
            <span className="breadcrumb-current">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
