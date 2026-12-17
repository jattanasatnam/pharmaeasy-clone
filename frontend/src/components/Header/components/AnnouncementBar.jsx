import React from 'react';

export default function AnnouncementBar({ onApplyWelcomePromo, onTrackOrder }) {
  return (
    <div className="header-top-bar">
      <div>
        <span>
          🚀 <strong>Express 2-Hour Delivery</strong> active in your area | Use code{' '}
          <button
            type="button"
            className="promo-pill-btn"
            onClick={onApplyWelcomePromo}
            title="Click to apply WELCOME15"
          >
            WELCOME15
          </button>{' '}
          for 15% OFF
        </span>
      </div>
      <div className="header-top-bar-right">
        <span>
          📞 Support: <strong>+1 (800) 555-CARE</strong>
        </span>
        <button
          type="button"
          className="track-order-btn"
          onClick={onTrackOrder}
        >
          Track Order
        </button>
      </div>
    </div>
  );
}
