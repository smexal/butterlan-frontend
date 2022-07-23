import React from 'react';
import '../../theme/components/indicator.scss';

export function Checkbox({ id = false, label = '' }) {
  if (!id) {
    return;
  }

  return (
    <div className="input-container-checkbox">
      <input type="checkbox" id={id} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
