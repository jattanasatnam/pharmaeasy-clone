import React from 'react';

export default function FooterNewsletterColumn({ email, onEmailChange, onSubmit }) {
  return (
    <div className="footer-col">
      <h4>Pharmacy Hotline</h4>
      <p className="footer-hotline-subtitle">
        Consult with our registered pharmacists:
      </p>
      <p className="footer-hotline-phone">
       +9172363000
      </p>
      <p className="footer-hotline-hours">
        Available Mon - Sun: 24/7 Live Support
      </p>

      <form className="footer-newsletter-form" onSubmit={onSubmit}>
        <input
          type="email"
          className="footer-newsletter-input"
          placeholder="Your email address"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
        />
        <button type="submit" className="btn btn-primary footer-newsletter-btn">
          Join
        </button>
      </form>
    </div>
  );
}
