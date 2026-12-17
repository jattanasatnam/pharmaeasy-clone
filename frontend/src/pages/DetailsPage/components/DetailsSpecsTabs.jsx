import React, { useState } from 'react';

const TABS = [
  { id: 'clinical', label: 'Clinical Specifications' },
  { id: 'dosage', label: 'Dosage & Usage' },
  { id: 'storage', label: 'Storage & Manufacturing' }
];

export default function DetailsSpecsTabs({ medicine }) {
  const [activeTab, setActiveTab] = useState('clinical');

  return (
    <div className="details-specs-card">
      <div className="details-specs-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`btn details-specs-tab-btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'clinical' && (
        <div className="details-specs-grid">
          <div>
            <span className="details-spec-label">Active Composition</span>
            <p className="details-spec-value">{medicine.composition}</p>
          </div>
          <div>
            <span className="details-spec-label">Generic Chemical Name</span>
            <p className="details-spec-value">{medicine.genericName}</p>
          </div>
          <div>
            <span className="details-spec-label">Prescription Requirement</span>
            <p className="details-spec-value">
              {medicine.prescriptionRequired === 'Yes'
                ? 'Valid Doctor Prescription Required'
                : 'Over-the-Counter (No Rx Required)'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'dosage' && (
        <div>
          <span className="details-spec-label">Standard Dosage &amp; Administration</span>
          <p className="details-dosage-value">{medicine.dosage}</p>
          <p className="details-dosage-note">
            Always follow advice provided by your personal doctor or licensed pharmacist. Do not exceed the stated dose.
          </p>
        </div>
      )}

      {activeTab === 'storage' && (
        <div className="details-specs-grid">
          <div>
            <span className="details-spec-label">Storage Guidelines</span>
            <p className="details-spec-value">{medicine.storage}</p>
          </div>
          <div>
            <span className="details-spec-label">Licensed Manufacturer</span>
            <p className="details-spec-value">{medicine.manufacturer}</p>
          </div>
          <div>
            <span className="details-spec-label">Packaging &amp; Presentation</span>
            <p className="details-spec-value">{medicine.packSize}</p>
          </div>
        </div>
      )}
    </div>
  );
}
