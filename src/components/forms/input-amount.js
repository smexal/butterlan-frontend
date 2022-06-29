import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/input.scss';

export function InputAmount({
  id = false,
  amount = '',
  onChange = () => {
    console.warn('no input handler');
  },
}) {
  if (id === false) {
    console.warn('input field without id');
    return;
  }

  return (
    <div className="input-container amount">
      <button className="minus">
        <FeatherIcon icon={'minus-circle'} size={18} />
      </button>
      <input
        type="number"
        onChange={onChange}
        name={id}
        id={id}
        value={amount}
        className={amount.length > 0 ? 'has-data' : ''}
      />
      <button className="plus">
        <FeatherIcon icon={'minus-circle'} size={18} />
      </button>
    </div>
  );
}

InputAmount.displayName = 'InputAmount';
