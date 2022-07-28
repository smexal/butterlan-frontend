import { CardArticleNoAction } from 'components/cards/article-noaction';
import { Price } from 'components/atoms/price';
import { useOrder } from 'hooks/useOrder';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';

import '../theme/views/checkout.scss';
import { Address } from 'components/forms/address';
import { Checkbox } from 'components/atoms/checkbox';
import { Trans } from 'react-i18next';
import { useState } from 'react';
import { PaymentSelection } from 'components/forms/payment-selection';
import { IconButton } from 'components/atoms/icon-button';
import { useUser } from 'hooks/useUser';
import { Loader } from 'components/atoms/loader';

const Checkout = () => {
  const { t } = useTranslation();
  const user = useUser();
  const [searchParams] = useSearchParams();
  const [hasInvoiceAddress, setHasInvoiceAddress] = useState(false);
  const { order } = useOrder(searchParams.get('order'));
  const [formLoading, setFormLoading] = useState(false);
  const [saveAddress, setSaveAddress] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(false);

  console.log(user);

  if (!order) {
    return;
  }
  if (order.status !== 'draft') {
    return;
  }

  const __processForm = () => {
    setFormLoading(true);
    if (saveAddress) {
      console.log('save address to profile...');
    }

    console.log(deliveryAddress);
  };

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
        {'country' in user ? (
          <Address
            street_no={user.street_no}
            country={user.country}
            zip={user.zip}
            city={user.city}
            onUpdate={(data) => {
              setDeliveryAddress(data);
            }}
          />
        ) : (
          <Loader />
        )}
        <Checkbox
          label={t('checkout.save_address')}
          id="save_address"
          onChange={() => setSaveAddress(!saveAddress)}
        />
      </div>
      <div className="section invoice-address">
        <h3>{t('checkout.invoiceAddress')}</h3>
        <Checkbox
          label={t('checkout.custom_invoice_address')}
          id="custom_invoice_address"
          onChange={() => setHasInvoiceAddress(!hasInvoiceAddress)}
        />
        {hasInvoiceAddress ? <Address /> : <></>}
      </div>
      <div className="section payment-method">
        <h3>{t('checkout.paymentMethod')}</h3>
        <PaymentSelection />
      </div>
      <div className="section payment-method">
        <h3>{t('checkout.terms')}</h3>
        <Checkbox
          label={
            <Trans i18nKey="checkout.terms_label">
              I accept the
              <Link
                to={t('checkout.terms_link')}
                target="_blank"
                rel="noopener noreferrer">
                general terms and conditions
              </Link>
            </Trans>
          }
          id="terms"
        />
      </div>
      <div className="proceed section">
        <IconButton
          icon="arrow-right"
          label={t('checkout.proceed')}
          type="prominent"
          onPress={__processForm}
          isLoading={formLoading}
        />
      </div>
    </div>
  );
};

export default Checkout;
