import React from 'react';
import './EmptyState.css';

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  variant = 'card',
  children
}) {
  return (
    <div className={`empty-state empty-state--${variant}`}>
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
      {children}
    </div>
  );
}
