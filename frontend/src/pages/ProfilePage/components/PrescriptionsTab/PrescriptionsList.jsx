import React from 'react';
import { PRESCRIPTION_STATUS_BADGE } from '../../../../constants';

export default function PrescriptionsList({ prescriptions }) {
  return (
    <div className="rx-list-col">
      <h3 className="rx-list-heading">Prescriptions on File ({prescriptions.length})</h3>
      {prescriptions.map((rx) => (
        <div key={rx.id} className="rx-item-card">
          <div className="rx-item-header">
            <strong className="rx-item-id">{rx.id}</strong>
            <span className={`badge-tag ${PRESCRIPTION_STATUS_BADGE[rx.status] || 'badge-amber'}`}>
              ● {rx.status}
            </span>
          </div>
          <h4 className="rx-item-doctor">{rx.doctor}</h4>
          <p className="rx-item-meta">
            {rx.hospital} &middot; {rx.date}
          </p>
          <div className="rx-item-medications">
            Medications: <strong>{rx.medications}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}
