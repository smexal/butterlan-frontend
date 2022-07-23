import React from 'react';
import '../theme/views/cart.scss';
import { Article } from 'components/cards/article';
import { Message } from 'components/cards/message';
import { IconButton } from 'components/atoms/icon-button';
import { clearCart, createOrder, getCartTotal, useCart } from 'lib/cart';
import { useTranslation } from 'react-i18next';
import { Price } from 'components/atoms/price';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { isLoggedIn } from 'lib/authentication';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';

const Cart = () => {
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const cart = useCart();
  const [checkoutInProgress, setCheckoutInProgress] = useState(false);
  let navigate = useNavigate();

  useEffect(() => {
    if (searchParams.get('toCheckout')) {
      toCheckout();
    }
  }, [searchParams]);

  const toCheckout = async () => {
    setCheckoutInProgress(true);

    if (!isLoggedIn()) {
      navigate('/login?back=' + encodeURIComponent('/cart?toCheckout=true'));
    } else {
      const order = await createOrder();
      setCheckoutInProgress(true);
      navigate('/checkout?order=' + order.nonce);
    }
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
              isLoading={checkoutInProgress}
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
