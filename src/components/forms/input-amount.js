import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/input.scss';

export function InputAmount({
  icon = false,
  id = false,
  label = false,
  amount = '',
  onChange = () => { console.warn('no input handler') },
}) {
  if(id === false) {
    console.warn('input field without id');
    return;
  }

  return (
    <div className="input-container amount">
      {icon ? <FeatherIcon icon={icon} size={22} /> : <></>}
      <input
        type='number'
        onChange={onChange} 
        name={id} 
        id={id} 
        value={amount} 
        className={amount.length > 0 ? 'has-data' : ''} 
      />
      {label ? <label htmlFor={id}>{label}</label> : <></>}
    </div>
  );
}

InputAmount.displayName = 'InputAmount';
