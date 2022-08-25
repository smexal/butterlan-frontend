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

  // Ticket Type A
  if (type.charCodeAt() === 65) {
    classes.push('seat type-a');
    logUndefined = false;
  }

  // Ticket Type B
  if (type.charCodeAt() === 66) {
    classes.push('seat type-b');
    logUndefined = false;
  }

  if (type.charCodeAt() === 32) {
    logUndefined = false;
    classes.push('spacer');
  }

  if (type.charCodeAt() === 45) {
    classes.push('horizontal line');
    logUndefined = false;
  }

  if (type.charCodeAt() === 124) {
    classes.push('vertical line');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9484) {
    classes.push('corner top-left');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9488) {
    classes.push('corner top-right');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9496) {
    classes.push('corner bottom-right');
    logUndefined = false;
  }

  if (type.charCodeAt() === 9492) {
    classes.push('corner bottom-left');
    logUndefined = false;
  }

  // ┬
  if (type.charCodeAt() === 9516) {
    classes.push('line horizontal split down');
    logUndefined = false;
  }

  // ┴
  if (type.charCodeAt() === 9524) {
    classes.push('line horizontal split up');
    logUndefined = false;
  }

  // ├
  if (type.charCodeAt() === 9500) {
    classes.push('line vertical split right');
    logUndefined = false;
  }

  // ┤
  if (type.charCodeAt() === 9508) {
    classes.push('line vertical split left');
    logUndefined = false;
  }

  // doors
  // ╚
  if (type.charCodeAt() === 9562) {
    classes.push('line horizontal door left');
    logUndefined = false;
  }

  // ╚
  if (type.charCodeAt() === 9565) {
    classes.push('line horizontal door right');
    logUndefined = false;
  }

  // \
  if (type.charCodeAt() === 92) {
    classes.push('line vertical door top');
    logUndefined = false;
  }

  // \
  if (type.charCodeAt() === 47) {
    classes.push('line vertical door bottom');
    logUndefined = false;
  }

  if (logUndefined) {
    console.log(type.charCodeAt(), type);
  }

  return <div className={`cell ${classes.join(' ')}`}>{type}</div>;
}
