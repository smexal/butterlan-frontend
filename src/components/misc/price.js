import React from 'react';
import '../../theme/components/price.scss';

export function Price({
  value = '0',
  currency = 'CHF'
}) {
  return (
    <span className="comp-price">
      <span className="value h2">{value.toFixed(2)}</span>
      <span className="currency strong uppercase discreet">{currency}</span>
    </span>
  );
}

Price.displayName = 'Price';

