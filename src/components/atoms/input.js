import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/input.scss';

export function Input({
  icon = false,
  id = false,
  label = false,
  data = '',
  type = 'text',
  autocomplete = false,
  onChange = () => {
    console.warn('no input handler');
  },
}) {
  if (id === false) {
    console.warn('input field without id');
    return;
  }

  return (
    <div className="input-container">
      {icon ? <FeatherIcon icon={icon} size={22} /> : <></>}
      <input
        type={type}
        onChange={onChange}
        name={id}
        id={id}
        value={data ? data : ''}
        autoComplete={autocomplete ? autocomplete : undefined}
        className={data && data.length > 0 ? 'has-data' : ''}
      />
      {label ? <label htmlFor={id}>{label}</label> : <></>}
    </div>
  );
}

Input.displayName = 'Input';
