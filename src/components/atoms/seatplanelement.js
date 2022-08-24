import React from 'react';

import '../../theme/components/seatplan-element.scss';

export function SeatPlanElement({ type, captions }) {
  // remove "newlines"
  let logUndefined = true;
  if (type.charCodeAt() === 13) {
    return;
  }

  const classes = [];
  if (!isNaN(parseInt(type, 10))) {
    return captions[type];
  }

  if (type.charCodeAt() === 32) {
    logUndefined = false;
    classes.push('spacer');
  }

  if (type.charCodeAt() === 45) {
    classes.push('horizontal');
    classes.push('line');
    logUndefined = false;
  }

  if (type.charCodeAt() === 124) {
    classes.push('vertical');
    classes.push('line');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9484) {
    classes.push('corner');
    classes.push('top-left');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9488) {
    classes.push('corner');
    classes.push('top-right');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9496) {
    classes.push('corner');
    classes.push('bottom-right');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9492) {
    classes.push('corner');
    classes.push('bottom-left');
    logUndefined = false;
  }

  if (logUndefined) {
    console.log(type.charCodeAt(), type);
  }

  return <div className={`cell ${classes.join(' ')}`}>{type}</div>;
}
