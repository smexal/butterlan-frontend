import React from 'react';

export function Indicator({ value = '0' }) {
  return <span className="indicator">{value}</span>;
}

Indicator.displayName = 'Indicator';
