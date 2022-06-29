import React from 'react';
import { CardEvent } from 'components/cards/event';
import { useEvents } from 'hooks/useEvents';
import { useTranslation } from 'react-i18next';

import '../theme/views/home.scss';

const Home = () => {
  const { events } = useEvents({ populate: true });
  const { t } = useTranslation();

  return (
    <div className="home wrapper">
      <div className="widget upcoming-events">
        <h2>{t('home.upcoming_events')}</h2>
        <div className="card-grid">
          {events.map(({ id, attributes }) => {
            return <CardEvent key={id} event={attributes} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
