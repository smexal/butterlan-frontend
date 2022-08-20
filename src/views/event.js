import React from 'react';

import { Article } from 'components/cards/article';
import { useEvent } from 'hooks/useEvent';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import '../theme/views/event.scss';
import { Seatplan } from 'components/layout/seatplan';

const Event = () => {
  let { slug } = useParams();
  const { event } = useEvent({ slug: slug });
  const { t } = useTranslation();

  return event ? (
    <div className="event">
      <div className="wrapper">
        <h1>
          {event.title}
          {event.motto ? (
            <>
              <br />
              <span className="highlight">{event.motto}</span>
            </>
          ) : (
            <></>
          )}
        </h1>
        <div className="content">
          <p className="discreet">{event.description}</p>
          {event.seatplan && event.seatplan !== 'none' ? (
            <section>
              <h2>{t('event.seatplan')}</h2>
              <Seatplan type={event.seatplan} />
            </section>
          ) : (
            <></>
          )}
          <section>
            <h2>{t('event.buy_ticket')}</h2>
            <div className="tickets">
              {'data' in event.tickets ? (
                event.tickets.data.map((buyable_ticket) => {
                  return (
                    <Article key={buyable_ticket.id} data={buyable_ticket} />
                  );
                })
              ) : (
                <></>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default Event;
