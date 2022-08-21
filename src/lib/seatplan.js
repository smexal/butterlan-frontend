import { SeatPlanElement } from 'components/atoms/seatplanelement';
import React from 'react';
import { StringIdGenerator } from 'utils/string';

export const seatplanParse = (_plan) => {
  let { plan, captions } = seatplanPreParse(_plan);
  const ids = new StringIdGenerator();
  const rows = plan.split('\n');
  const planRows = [];
  for (var rowIndex in rows) {
    const rowItems = rows[rowIndex].split('');
    const rowElements = [];
    for (var columnIndex in rowItems) {
      rowElements.push(
        <SeatPlanElement
          key={rowIndex + ':' + columnIndex}
          type={rowItems[columnIndex]}
          captions={captions}
        />,
      );
    }
    planRows.push(
      <div className="row" key={rowIndex}>
        <div className="label">{ids.next()}</div>
        <div className="elements">{rowElements}</div>
      </div>,
    );
  }
  return planRows;
};

export const seatplanPreParse = (plan) => {
  const lines = plan.split('\n');
  var newPlan = [];
  var captions = [];
  var captionsFound = false;

  for (let index in lines) {
    if (captionsFound) {
      let caption = lines[index].split(' ');
      captions[caption[0]] = (
        <div className={`cell caption ${caption[1] == 'V' ? 'vert' : ''}`}>
          {caption[2]}
        </div>
      );
    }
    if (lines[index] === '###') {
      captionsFound = true;
    }
    if (!captionsFound) {
      newPlan.push(lines[index]);
    }
  }

  return { plan: newPlan.join('\n'), captions: captions };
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
