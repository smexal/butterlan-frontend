import { CardArticleNoAction } from 'components/cards/article-noaction';
import { Price } from 'components/atoms/price';
import { useOrder } from 'hooks/useOrder';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import '../theme/views/checkout.scss';

const Checkout = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const { order } = useOrder(searchParams.get('order'));

  if (!order) {
    return;
  }
  if (order.status !== 'draft') {
    return;
  }

  console.log(order);

  return (
    <div className="wrapper view checkout">
      <div className="header">
        <h1>{t('checkout.title')}</h1>
      </div>
      <div className="summary">
        <h3>{t('checkout.summary')}</h3>
        <div className="items">
          {order.cart.map((article) => {
            return <CardArticleNoAction key={article.id} article={article} />;
          })}
        </div>
        <div className="total">
          <small className="strong uppercase discreet">
            {t('checkout.total')}
          </small>
          <Price value={order.price} />
        </div>
      </div>
      <div className="section delivery-address">
        <h3>{t('checkout.deliveryAddress')}</h3>
        ...
      </div>
      <div className="section invoice-address">
        <h3>{t('checkout.invoiceAddress')}</h3>
        ...
      </div>
      <div className="section payment-method">
        <h3>{t('checkout.paymentMethod')}</h3>
        ...
      </div>
    </div>
  );
};

export default Checkout;
