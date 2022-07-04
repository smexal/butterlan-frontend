import React from 'react';
import { useTranslation } from 'react-i18next';

import '../theme/views/checkout.scss';

const Checkout = () => {
  const { t } = useTranslation();

  return (
    <div className="wrapper view cart">
      <div className="header">
        <h1>{t('checkout.title')}</h1>
      </div>
    </div>
  );
};

export default Checkout;
