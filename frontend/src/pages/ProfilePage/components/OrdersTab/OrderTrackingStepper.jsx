import React from 'react';
import { TRACKING_STEPS } from '../../../../constants';

export default function OrderTrackingStepper() {
  return (
    <div className="order-tracking-stepper">
      {TRACKING_STEPS.map((step) => (
        <div key={step.label}>
          <div className={`order-step-icon ${step.muted ? 'order-step-icon--muted' : step.icon === '⚡' ? 'order-step-icon--active' : 'order-step-icon--done'}`}>
            {step.icon}
          </div>
          {step.muted ? (
            <span className="order-step-label-muted">{step.label}</span>
          ) : (
            <strong>{step.label}</strong>
          )}
        </div>
      ))}
    </div>
  );
}
