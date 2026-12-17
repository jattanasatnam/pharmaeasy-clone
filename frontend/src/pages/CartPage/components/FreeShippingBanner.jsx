import React from 'react';
import { ShippingProgressBar } from '../../../components';

export default function FreeShippingBanner({
  freeShippingQualified,
  amountToFreeShipping,
  freeShippingProgress
}) {
  return (
    <ShippingProgressBar
      freeShippingQualified={freeShippingQualified}
      amountToFreeShipping={amountToFreeShipping}
      freeShippingProgress={freeShippingProgress}
      variant="banner"
    />
  );
}
