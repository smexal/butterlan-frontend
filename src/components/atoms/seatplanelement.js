import React from 'react';

import '../../theme/components/seatplan-element.scss';

export function SeatPlanElement({ type, captions }) {
  const classes = [];
  if (!isNaN(parseInt(type, 10))) {
    return captions[type];
  }

  if (type === ' ') {
    classes.push('spacer');
  }

  return <div className={`cell ${classes.join(' ')}`}>{type}</div>;
}
