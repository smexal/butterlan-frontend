import React from 'react';
import { Article } from 'components/cards/article';
import { Message } from 'components/cards/message';
import { IconButton } from 'components/forms/icon-button';
import { clearCart, getCartTotal, useCart } from 'lib/cart';
import { useTranslation } from 'react-i18next';
import { Price } from 'components/misc/price';
import { useNavigate } from 'react-router-dom';

import '../theme/views/cart.scss';

const Cart = () => {
  const { t } = useTranslation();
  const cart = useCart();
  let navigate = useNavigate();

  const toCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="wrapper view cart">
      <div className="header">
        <h1>{t('cart.title')}</h1>
        {cart.length > 0 ? (
          <div className="actions">
            <IconButton
              onPress={clearCart}
              icon="trash"
              label={t('cart.clear')}
            />
            <IconButton
              onPress={toCheckout}
              icon="arrow-right"
              label={t('cart.checkout')}
              type="prominent"
            />
          </div>
        ) : (
          <></>
        )}
      </div>
      {cart.length === 0 ? (
        <Message message={t('cart.empty')} type="info" />
      ) : (
        <>
          <div className="items">
            {cart.map((item) => {
              return <Article key={item.id} data={item} type="cart" />;
            })}
          </div>
          <div className="subtotal">
            <h3>{t('cart.subtotal')}</h3>
            <Price value={getCartTotal()} />
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
