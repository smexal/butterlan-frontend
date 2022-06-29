import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/input.scss';
import { useState } from 'react';

export function InputAmount({
  id = false,
  amount = 0,
  onChange = (change) => {
    console.warn('handle amount "change" - missing', change);
  },
}) {
  const [number, setNumber] = useState(amount);
  if (id === false) {
    console.warn('input field without id');
    return;
  }

  return (
    <div className="input-container amount">
      <button
        className="minus"
        onClick={() => {
          let num = number - 1;
          setNumber(num);
          onChange('-1');
        }}>
        <FeatherIcon icon={'minus-circle'} size={18} />
      </button>
      <input
        type="number"
        onChange={(event) => {
          setNumber(event.target.value);
          onChange(event.target.value);
        }}
        name={id}
        id={id}
        value={number}
        className={number.length > 0 ? 'has-data' : ''}
      />
      <button
        className="plus"
        onClick={() => {
          onChange('+1');
          let num = number + 1;
          setNumber(num);
        }}>
        <FeatherIcon icon={'plus-circle'} size={18} />
      </button>
    </div>
  );
}

InputAmount.displayName = 'InputAmount';
