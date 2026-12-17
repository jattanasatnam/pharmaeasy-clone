import React from 'react';

export default function PrescriptionUploadForm({
  uploadDoctorName,
  onDoctorNameChange,
  onFileNameChange,
  onUploadPrescription
}) {
  return (
    <div className="rx-upload-card">
      <h3 className="rx-card-heading">Upload Doctor Prescription</h3>
      <p className="rx-upload-subtitle">
        Upload your doctor's signed prescription. Our pharmacists will verify and prepare your medications.
      </p>

      <form onSubmit={onUploadPrescription}>
        <div className="rx-form-field">
          <label className="rx-form-label">Doctor / Clinic Name *</label>
          <input
            type="text"
            className="rx-text-input"
            placeholder="e.g. Dr. Jennifer Adams"
            value={uploadDoctorName}
            onChange={(e) => onDoctorNameChange(e.target.value)}
          />
        </div>

        <div className="rx-form-field rx-form-field--file">
          <label className="rx-form-label">Prescription File (PDF or Image)</label>
          <input
            type="file"
            className="rx-file-input"
            onChange={(e) => onFileNameChange(e.target.files?.[0]?.name || '')}
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Submit for Pharmacist Review
        </button>
      </form>
    </div>
  );
}
