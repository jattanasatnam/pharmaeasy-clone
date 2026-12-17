import React from 'react';
import './Modal.css';

export default function Modal({
  isOpen,
  onClose,
  size = 'md',
  className = '',
  children
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-card modal-card--${size} ${className}`.trim()}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}
