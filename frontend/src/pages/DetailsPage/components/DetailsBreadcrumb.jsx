import React from 'react';
import { useApp } from '../../../context';
import { Breadcrumb } from '../../../components';

export default function DetailsBreadcrumb({ category, medicineName }) {
  const { navigateTo } = useApp();

  return (
    <Breadcrumb
      items={[
        { label: 'Home', onClick: () => navigateTo('home') },
        { label: category, onClick: () => navigateTo('medicines', null, category) },
        { label: medicineName }
      ]}
    />
  );
}
