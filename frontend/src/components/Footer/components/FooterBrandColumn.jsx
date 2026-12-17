import React from 'react';
import { BrandLogo } from '../../common';

export default function FooterBrandColumn() {
  return (
    <div className="footer-col">
      <BrandLogo className="footer-brand-logo" />
      <p className="footer-brand-desc">
        Your trusted digital pharmacy delivering genuine medications, immunity supplements, and clinical healthcare essentials verified by licensed pharmacists.
      </p>
      <div className="footer-badges">
        <span className="badge-tag badge-green">✓ Licensed Pharmacy</span>
        <span className="badge-tag badge-teal">✓ Temperature Controlled</span>
      </div>
    </div>
  );
}
