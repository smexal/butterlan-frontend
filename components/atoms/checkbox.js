import React from 'react';

export function Checkbox({
  id = false,
  label = '',
  onChange = () => {
    console.log('checkbox no onchange handler');
  },
}) {
  if (!id) {
    return;
  }

  return (
    <div className="input-container-checkbox">
      <input type="checkbox" id={id} onChange={onChange} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
