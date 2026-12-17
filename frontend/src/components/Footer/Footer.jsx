import React, { useState } from 'react';
import { useApp } from '../../context';
import { FOOTER_QUICK_LINKS, FOOTER_CATEGORY_LINKS } from '../../constants';
import {
  FooterBrandColumn,
  FooterLinkColumn,
  FooterNewsletterColumn
} from './components';
import './Footer.css';

export default function Footer() {
  const { navigateTo, showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
      return;
    }
    showToast('Subscribed!', 'Thank you for subscribing to MedFind health updates & discounts.', 'success');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <FooterBrandColumn />

        <FooterLinkColumn
          title="Quick Navigation"
          links={FOOTER_QUICK_LINKS}
          onLinkClick={(item) => navigateTo(item.page)}
        />

        <FooterLinkColumn
          title="Categories"
          links={FOOTER_CATEGORY_LINKS}
          onLinkClick={(item) => navigateTo('medicines', null, item.category)}
        />

        <FooterNewsletterColumn
          email={email}
          onEmailChange={setEmail}
          onSubmit={handleSubscribe}
        />
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MedFind. All rights reserved. FDA-registered &amp; state board verified online pharmacy.</p>
      </div>
    </footer>
  );
}
