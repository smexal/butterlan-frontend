import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="home wrapper">
      <h2>{t('home.upcoming_events')}</h2>
    </div>
  );
};

export default Home;
