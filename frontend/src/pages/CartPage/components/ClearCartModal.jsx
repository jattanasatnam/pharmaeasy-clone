import React from 'react';
import { Modal } from '../../../components';

export default function ClearCartModal({ isOpen, onClose, onConfirmClear }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="clear-modal-icon">🗑️</div>
      <h3 className="clear-modal-title">Clear Shopping Bag?</h3>
      <p className="clear-modal-desc">
        Are you sure you want to remove all items from your shopping bag?
      </p>
      <div className="clear-modal-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="btn btn-danger-outline" onClick={onConfirmClear}>
          Yes, Clear Bag
        </button>
      </div>
    </Modal>
  );
}
