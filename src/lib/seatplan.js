import { SeatPlanElement } from 'components/atoms/seatplanelement';
import React from 'react';
import { StringIdGenerator } from 'utils/string';

export const seatplanParse = (_plan) => {
  let { plan, captions, columns } = seatplanPreParse(_plan);
  const ids = new StringIdGenerator();
  const rows = plan.split('\n');
  const planRows = [];

  // render top row with column numbers
  let columnNames = [];
  for (var index = 0; index < columns; index++) {
    columnNames.push(
      <div className="label" key={index}>
        {index}
      </div>,
    );
  }
  planRows.push(<div className="row">{columnNames}</div>);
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
  let lines = plan.split('\n');
  var newPlan = [];
  var captions = [];
  var captionsFound = false;
  var columns = 0;

  for (let index in lines) {
    if (columns < lines[index].length) {
      columns = lines[index].length;
    }
    if (captionsFound) {
      let caption = lines[index].split(' ');
      let text = caption[2];
      if (
        text.substr(caption[2].length - 1, caption[2].length).charCodeAt() ===
        13
      ) {
        text = text.substr(0, text.length - 1);
      }
      captions[caption[0]] = (
        <div className={`cell caption ${caption[1] == 'V' ? 'vert' : ''}`}>
          {text}
        </div>
      );
    }
    if (lines[index].indexOf('###') === 0) {
      captionsFound = true;
    }
    if (!captionsFound) {
      newPlan.push(lines[index]);
    }
  }

  return { plan: newPlan.join('\n'), captions: captions, columns: columns };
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
