import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { Link } from 'react-router-dom';
import { formatDate } from 'utils/date';
import { useTranslation } from 'react-i18next';
import { getTicketAmount } from 'lib/events';
import { useEffect, useState } from 'react';

import '../../theme/components/cards.scss';

export function CardEvent({ event }) {
  const { t } = useTranslation();
  const [amount, setAmount] = useState(false);

  useEffect(() => {
    setAmount(getTicketAmount(event));
  }, [event]);

  return (
    <Link className="card event" to={`/event/${event.slug}`}>
      <div className="inner">
        <div>
          <h3>{event.title}</h3>
          <small className="uppercase discreet">
            {formatDate(event.start, true)} - {formatDate(event.end, true)}
          </small>
        </div>
        <small className="uppercase discreet">
          {event.participants.data.length > 0 ? (
            <>{event.participants.data.length} / </>
          ) : (
            <></>
          )}
          {amount ? `${amount} ${t('event.participants')}` : <></>}
        </small>
      </div>
      <div className="right">
        <div className="image-area">
          {event.logo.data ? (
            <img
              width={80}
              src={event.logo.data.attributes.url}
              alt={event.logo.data.attributes.alternativeText}
            />
          ) : (
            <></>
          )}
        </div>
        <div className="button-area">
          <FeatherIcon icon={'chevrons-right'} size={18} />
        </div>
      </div>
    </Link>
  );
}

CardEvent.displayName = 'CardEvent';
