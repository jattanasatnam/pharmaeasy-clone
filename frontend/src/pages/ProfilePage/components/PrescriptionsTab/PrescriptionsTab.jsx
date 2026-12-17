import React from 'react';
import PrescriptionUploadForm from './PrescriptionUploadForm';
import PrescriptionsList from './PrescriptionsList';

export default function PrescriptionsTab({
  prescriptions,
  uploadDoctorName,
  onDoctorNameChange,
  onFileNameChange,
  onUploadPrescription
}) {
  return (
    <div className="rx-tab-grid">
      <PrescriptionUploadForm
        uploadDoctorName={uploadDoctorName}
        onDoctorNameChange={onDoctorNameChange}
        onFileNameChange={onFileNameChange}
        onUploadPrescription={onUploadPrescription}
      />

      <PrescriptionsList prescriptions={prescriptions} />
    </div>
  );
}
