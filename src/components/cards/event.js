import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { Link } from 'react-router-dom';
import '../../theme/components/cards.scss';
import { formatDate } from 'utils/date';

export function CardEvent({ event }) {
  console.log(event);
  return (
    <Link className="card event" to="/">
      <div className="inner">
        <div>
          <h3>{event.title}</h3>
          <small className="uppercase discreet">
            {formatDate(event.start, true)} - {formatDate(event.end, true)}
          </small>
        </div>
        <small className="uppercase discreet">30 / 40 Teilnehmer</small>
      </div>
      <div className="button-area">
        <FeatherIcon icon={"chevrons-right"} size={18} />
      </div>
    </Link>
  );
}

CardEvent.displayName = 'CardEvent';
