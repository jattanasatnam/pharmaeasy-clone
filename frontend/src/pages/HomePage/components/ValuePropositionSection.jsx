import React from 'react';
import { VALUE_FEATURES } from '../../../constants';

export default function ValuePropositionSection() {
  return (
    <section className="section-wrap">
      <div className="section-heading-bar section-heading-bar--centered">
        <h2 className="section-title">Why Patients Choose MedFind</h2>
        <p className="section-desc">Committed to clinical excellence, strict privacy, and uninterrupted patient care</p>
      </div>

      <div className="features-grid">
        {VALUE_FEATURES.map((feature) => (
          <div key={feature.title} className="feature-box">
            <span className="feature-icon">{feature.icon}</span>
            <h4 className="feature-title">{feature.title}</h4>
            <p className="feature-desc">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
