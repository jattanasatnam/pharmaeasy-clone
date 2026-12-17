import React from 'react';

const TOAST_ICONS = {
  success: '✓',
  info: 'ℹ',
  warning: '⚠',
  danger: '✕'
};

export default function ToastItem({ toast, onDismiss }) {
  const icon = TOAST_ICONS[toast.type] || TOAST_ICONS.success;

  return (
    <div className={`toast-card toast-${toast.type} toast-show`} role="alert">
      <div className="toast-icon">{icon}</div>
      <div className="toast-body">
        <h5 className="toast-title">{toast.title}</h5>
        <p className="toast-msg">{toast.message}</p>
      </div>
      <button
        type="button"
        className="toast-close"
        onClick={() => onDismiss(toast.id)}
        aria-label="Close notification"
      >
        &times;
      </button>
      <div className="toast-progress"></div>
    </div>
  );
}
