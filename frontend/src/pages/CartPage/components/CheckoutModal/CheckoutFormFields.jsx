import React from 'react';
import { DELIVERY_WINDOWS } from '../../../../constants';

export default function CheckoutFormFields({ formState }) {
  const {
    fullName,
    setFullName,
    phone,
    setPhone,
    address,
    setAddress,
    city,
    setCity,
    zip,
    setZip,
    deliveryWindow,
    setDeliveryWindow
  } = formState;

  return (
    <>
      <div className="checkout-field">
        <label className="checkout-label">Patient Full Name *</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="checkout-input"
        />
      </div>

      <div className="checkout-field">
        <label className="checkout-label">Phone Number (For SMS Tracking &amp; Delivery OTP) *</label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="checkout-input"
        />
      </div>

      <div className="checkout-field">
        <label className="checkout-label">Delivery Street Address *</label>
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="checkout-input"
        />
      </div>

      <div className="checkout-grid-2">
        <div>
          <label className="checkout-label">City *</label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="checkout-input"
          />
        </div>
        <div>
          <label className="checkout-label">ZIP / Postal Code *</label>
          <input
            type="text"
            required
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            className="checkout-input"
          />
        </div>
      </div>

      <div className="checkout-field">
        <label className="checkout-label">Preferred Delivery Window</label>
        <select
          value={deliveryWindow}
          onChange={(e) => setDeliveryWindow(e.target.value)}
          className="checkout-input"
        >
          {DELIVERY_WINDOWS.map((win) => (
            <option key={win.value} value={win.value}>
              {win.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
