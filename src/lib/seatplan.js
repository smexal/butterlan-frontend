import { SeatPlanElement } from 'components/atoms/seatplanelement';
import React from 'react';
import { StringIdGenerator } from 'utils/string';

export const seatplanParse = (plan) => {
  const ids = new StringIdGenerator();
  const rows = plan.split('\n');
  const planRows = [];
  for (var rowIndex in rows) {
    const rowItems = rows[rowIndex].split();
    const rowElements = [];
    for (var columnIndex in rowItems) {
      rowElements.push(
        <SeatPlanElement
          key={rowIndex + ':' + columnIndex}
          type={rowItems[columnIndex]}
        />,
      );
    }
    planRows.push(
      <div className="row" key={rowIndex}>
        <div className="row-label">{ids.next()}</div>
        <div className="row-elements">{rowElements}</div>
      </div>,
    );
  }
  return planRows;
};

export const seatplanLoad = async (_plan) => {
  let plan = '';
  await fetch(_plan)
    .then((r) => r.text())
    .then((text) => {
      plan = text;
    });
  return plan;
};
