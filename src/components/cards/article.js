import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Price } from 'components/atoms/price';
import { IconButton } from 'components/atoms/icon-button';
import { addToCart, setCartArticleAmount } from 'lib/cart';
import { toast } from 'react-toastify';

import '../../theme/components/card-article.scss';
import { InputAmount } from 'components/atoms/input-amount';

export function Article({ data = {}, type = 'buy' }) {
  const [icon, setIcon] = useState(false);
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const __addToCart = () => {
    if (!isLoading) {
      setIsLoading(true);
      addToCart(data);

      setTimeout(() => {
        toast.success(t('article.add_success'));
        setIsLoading(false);
      }, 1000);
    }
  };

  const __onCartAmountChange = (change) => {
    if (change === '+1') {
      setCartArticleAmount(data, data.amount + 1);
    } else if (change === '-1') {
      setCartArticleAmount(data, data.amount - 1);
    } else {
      setCartArticleAmount(data, change);
    }
  };

  useEffect(() => {
    switch (data.attributes.category) {
      case 'ticket':
        setIcon(<FeatherIcon icon={'tag'} size={24} />);
        break;

      default:
        setIcon(<FeatherIcon icon={'file'} size={24} />);
        break;
    }
  }, [data]);

  return (
    <div className={`card line article card-${type}`}>
      <div>
        <div className="category">{icon}</div>
        <div className="texts">
          {type === 'buy' ? (
            <h2>{data.attributes.title}</h2>
          ) : (
            <h3>{data.attributes.title}</h3>
          )}
          {type === 'buy' ? (
            data.attributes.description ? (
              <p className="discreet">{data.attributes.description}</p>
            ) : (
              <></>
            )
          ) : (
            <></>
          )}
          {type === 'cart' ? <Price value={data.attributes.price} /> : <></>}
        </div>
      </div>
      <div className="meta">
        {type === 'buy' ? (
          <small className="stock strong">
            <Trans i18nKey="article.available">
              {{ stock: data.attributes.stock }}x Available
            </Trans>
          </small>
        ) : (
          <></>
        )}
        {type === 'buy' ? (
          <>
            <Price value={data.attributes.price} />
            <IconButton
              icon={'shopping-bag'}
              label={t('article.add_to_cart')}
              onPress={__addToCart}
              isLoading={isLoading}
            />
          </>
        ) : (
          <></>
        )}
        {type === 'cart' ? (
          <>
            <InputAmount
              amount={data.amount}
              id={data.id}
              onChange={__onCartAmountChange}
            />
            <Price value={data.attributes.price * data.amount} />
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}

Article.displayName = 'Article';
