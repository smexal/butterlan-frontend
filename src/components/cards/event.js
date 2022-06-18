import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { Link } from 'react-router-dom';
import '../../theme/components/cards.scss';
import { formatDate } from 'utils/date';

export function CardEvent({ event }) {
  console.log(event);
  return (
    <Link className="card event" to={`/event/${event.slug}`}>
      <div className="inner">
        <div>
          <h3>{event.title}</h3>
          <small className="uppercase discreet">
            {formatDate(event.start, true)} - {formatDate(event.end, true)}
          </small>
        </div>
        <small className="uppercase discreet">30 / 40 Teilnehmer</small>
      </div>
      <div className="right">
        <div className="image-area">
          {event.logo.data ? <img width={80} src={event.logo.data.attributes.url} alt={event.logo.data.attributes.alternativeText} /> : <></>}
        </div>
        <div className="button-area">
          <FeatherIcon icon={"chevrons-right"} size={18} />
        </div>
      </div>
    </Link>
  );
}

CardEvent.displayName = 'CardEvent';
