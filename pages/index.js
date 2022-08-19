import React from 'react';
import { useTranslation } from 'react-i18next';
import { CardEvent } from 'components/cards/event';

const App = (props) => {
  const { events } = props;
  const { t } = useTranslation();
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

export async function getServerSideProps(context) {
  const filter = 'filters[start][$gte]=' + new Date().toISOString();

  const res = await fetch(`${process.env.API_URL}/events?${filter}`);
  const json = await res.json();
  return { props: { events: json.data, pagination: json.meta.pagination } };
}

export default App;
