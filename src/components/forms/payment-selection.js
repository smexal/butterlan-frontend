import React from 'react';
import { t } from 'i18next';
import { Radio } from 'components/atoms/radio';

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
    <div className="payment-selection radio-group">
      {methods.map((method) => {
        return (
          <Radio
            key={method.id}
            id={method.id}
            label={method.label}
            group="payment-method"
          />
        );
      })}
    </div>
  );
}
