import React from 'react';
import { t } from 'i18next';
import { Radio } from 'components/atoms/radio';
import { useState } from 'react';
import { useEffect } from 'react';

export function PaymentSelection({ onUpdate = () => {} }) {
  const [selectedValue, setSelectedValue] = useState(false);

  useEffect(() => {
    onUpdate(selectedValue);
  }, [selectedValue]);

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
            onChange={() => {
              setSelectedValue(method.id);
            }}
          />
        );
      })}
    </div>
  );
}
