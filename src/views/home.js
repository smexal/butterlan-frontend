import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home wrapper">
      <div className="widget">
        <h2>{t('home.upcoming_events')}</h2>
      </div>
    </div>
  );
};

export default Home;
