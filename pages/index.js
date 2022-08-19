import React from 'react';
import { useEvents } from 'hooks/useEvents';
import { CardEvent } from 'components/cards/event';

const App = () => {
  const { events } = useEvents({ populate: true });
  const t = (p) => p;
  return (
    <div className="app">
      <main className="main-content">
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
      </main>
    </div>
  );
};

export default App;
