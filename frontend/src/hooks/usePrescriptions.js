import { useState, useCallback } from 'react';
import { INITIAL_PRESCRIPTIONS } from '../constants';
import { generatePrescriptionId } from '../utils';

/**
 * Manages prescription records and upload form state on ProfilePage.
 */
export function usePrescriptions(showToast) {
  const [prescriptions, setPrescriptions] = useState(INITIAL_PRESCRIPTIONS);
  const [uploadDoctorName, setUploadDoctorName] = useState('');
  const [uploadFileName, setUploadFileName] = useState('');

  const handleUploadPrescription = useCallback(
    (e) => {
      e.preventDefault();
      if (!uploadDoctorName) {
        showToast('Doctor Name Required', 'Please provide the prescribing doctor name.', 'warning');
        return;
      }
      const newRx = {
        id: generatePrescriptionId(),
        doctor: uploadDoctorName,
        hospital: 'City Medical Board',
        date: 'Today',
        status: 'Under Review',
        medications: uploadFileName || 'Prescription Image Document.pdf'
      };
      setPrescriptions((prev) => [newRx, ...prev]);
      setUploadDoctorName('');
      setUploadFileName('');
      showToast('Prescription Uploaded', 'Our pharmacist is verifying your prescription.', 'success');
    },
    [uploadDoctorName, uploadFileName, showToast]
  );

  return {
    prescriptions,
    uploadDoctorName,
    setUploadDoctorName,
    setUploadFileName,
    handleUploadPrescription
  };
}
