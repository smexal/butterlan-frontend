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
import { validateAddress } from 'lib/validators';
import { Message } from 'components/cards/message';
import { userUpdate } from 'lib/user';
import { orderConfirm, orderUpdate } from 'lib/order';
import { paymentStripeRedirect } from 'lib/payment';
import { clearCart } from 'lib/cart';
import { LayoutConfirm } from 'components/layout/confirm';

const Checkout = () => {
  const { t } = useTranslation();
  const user = useUser();
  const [searchParams] = useSearchParams();
  const [hasInvoiceAddress, setHasInvoiceAddress] = useState(false);
  const { order } = useOrder(searchParams.get('order'));
  const [formLoading, setFormLoading] = useState(false);
  const [saveAddress, setSaveAddress] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(false);
  const [invoiceAddress, setInvoiceAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);

  if (!order) {
    return;
  }
  if (order.status !== 'draft') {
    let success = searchParams.get('success');
    if (success) {
      orderConfirm(searchParams.get('token'));
      return (
        <LayoutConfirm
          title={t('checkout.confirm.title')}
          description={t('checkout.confirm.description')}
        />
      );
    }
    return;
  }

  const __processForm = async () => {
    setFormLoading(true);

    if (!validateAddress(deliveryAddress)) {
      setErrorMessage(t('checkout.errors.invalidDeliveryAddress'));
      setFormLoading(false);
      return;
    }

    if (!paymentMethod) {
      setErrorMessage(t('checkout.errors.invalidPaymentMethod'));
      setFormLoading(false);
      return;
    }

    if (!termsChecked) {
      setErrorMessage(t('checkout.errors.termsNotChecked'));
      setFormLoading(false);
      return;
    }
    console.log(deliveryAddress);
    console.log(invoiceAddress);
    console.log(paymentMethod);
    console.log(termsChecked);

    setErrorMessage(false);

    if (saveAddress) {
      userUpdate(deliveryAddress);
    }
    const response = await orderUpdate(order.id, {
      payment_type: paymentMethod,
      address_delivery: deliveryAddress,
      address_invoice: invoiceAddress,
    });
    if ('payment' in response) {
      clearCart();
      switch (response.payment) {
        case 'stripe':
          paymentStripeRedirect(response.id);
          break;

        default:
          break;
      }
    }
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
        {hasInvoiceAddress ? (
          <Address
            onUpdate={(data) => {
              setInvoiceAddress(data);
            }}
          />
        ) : (
          <></>
        )}
      </div>
      <div className="section payment-method">
        <h3>{t('checkout.paymentMethod')}</h3>
        <PaymentSelection onUpdate={setPaymentMethod} />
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
          onChange={() => setTermsChecked(!termsChecked)}
        />
      </div>
      <div className="proceed section">
        {errorMessage ? (
          <Message message={errorMessage} type="warning" />
        ) : (
          <i></i>
        )}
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
