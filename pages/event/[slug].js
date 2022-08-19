import React from 'react';

import { useRouter } from '/next/router';
import { Article } from 'components/cards/article';
import { useEvent } from 'hooks/useEvent';

const Event = () => {
  const router = useRouter();
  const { slug } = router.query;
  const { event } = useEvent({ slug: slug });

  return (
    <>
      {event && (
        <div className="event">
          <div className="wrapper">
            <h1>
              {event.title}
              {event.motto && (
                <>
                  <br />
                  <span className="highlight">{event.motto}</span>
                </>
              )}
            </h1>
            <p className="discreet">{event.description}</p>
            <div className="tickets">
              {'data' in event.tickets &&
                event.tickets.data.map((buyable_ticket) => {
                  return (
                    <Article key={buyable_ticket.id} data={buyable_ticket} />
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Event;
