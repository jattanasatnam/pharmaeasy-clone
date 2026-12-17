import { useState, useCallback } from 'react';
import { DEFAULT_CHECKOUT_FORM } from '../constants';

/**
 * Manages checkout form fields and order submission workflow.
 */
export function useCheckoutForm({ placeOrder, showToast }) {
  const [fullName, setFullName] = useState(DEFAULT_CHECKOUT_FORM.fullName);
  const [phone, setPhone] = useState(DEFAULT_CHECKOUT_FORM.phone);
  const [address, setAddress] = useState(DEFAULT_CHECKOUT_FORM.address);
  const [city, setCity] = useState(DEFAULT_CHECKOUT_FORM.city);
  const [zip, setZip] = useState(DEFAULT_CHECKOUT_FORM.zip);
  const [deliveryWindow, setDeliveryWindow] = useState(DEFAULT_CHECKOUT_FORM.deliveryWindow);
  const [paymentOption, setPaymentOption] = useState(DEFAULT_CHECKOUT_FORM.paymentOption);
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleCheckoutSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const order = placeOrder({
        name: fullName,
        phone,
        address: `${address}, ${city} ${zip}`,
        paymentMethod: paymentOption,
        deliveryWindow
      });
      if (order) {
        setPlacedOrder(order);
        showToast('Order Confirmed', `Order #${order.orderId} placed successfully!`, 'success');
      }
    },
    [placeOrder, fullName, phone, address, city, zip, paymentOption, deliveryWindow, showToast]
  );

  return {
    placedOrder,
    setPlacedOrder,
    handleCheckoutSubmit,
    formState: {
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
      setDeliveryWindow,
      paymentOption,
      setPaymentOption
    }
  };
}
