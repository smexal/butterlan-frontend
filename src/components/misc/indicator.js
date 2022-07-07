import React from 'react';
import '../../theme/components/indicator.scss';

export function Indicator({ value = '0' }) {
  return <span className="indicator">{value}</span>;
}

Indicator.displayName = 'Indicator';
