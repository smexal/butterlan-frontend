import React from 'react';
import { t } from 'i18next';

export function PaymentSelection() {
  const methods = [
    {
      id: 'payment-transaction',
      label: t('paymentMethods.transaction'),
    },
    {
      id: 'payment-creditcard',
      label: t('paymentMethods.creditcard'),
    },
    {
      id: 'payment-paypal',
      label: t('paymentMethods.paypal'),
    },
  ];

  return (
    <div className="payment-selection">
      {methods.map((method) => {
        return (
          <div className="payment-choice" key={method.id}>
            <input type="radio" name="payment-selection" id={method.id} />
            <label htmlFor={method.id}>{method.label}</label>
          </div>
        );
      })}
    </div>
  );
}
