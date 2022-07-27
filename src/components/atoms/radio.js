import React from 'react';
import '../../theme/components/radio.scss';

export function Radio({ id = false, label = '', group = false }) {
  if (!group) {
    console.warn('Unknown Radio Group');
    return;
  }

  if (!id) {
    console.warn('Unknown Radio ID');
    return;
  }

  return (
    <div className={`radio-element ${group}`}>
      <input type="radio" name="payment-selection" id={id} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
