import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { Price } from 'components/misc/price';
import { IconButton } from 'components/forms/icon-button';

import '../../theme/components/cards.scss';


export function Article({
  data = {}
}) {
  const [icon, setIcon] = useState(false);
  const { t } = useTranslation();

  console.log(data);

  useEffect(() => {
    switch (data.attributes.category) {
      case 'ticket':
        setIcon(<FeatherIcon icon={"user-plus"} size={24} />);
        break;
    
      default:
        setIcon(<FeatherIcon icon={"tag"} size={24} />);
        break;
    }

  }, [data]);

  return (
    <div className={`card line article`}>
      <div>
        <div className="category">
            {icon}
        </div>
        <div className="texts">
          <h2>{data.attributes.title}</h2>
          <p className="discreet">{data.attributes.description}</p>
        </div>
      </div>
      <div className="meta">
        <small className="stock strong">
        <Trans i18nKey="article.available">
          {{ stock: data.attributes.stock }}x Available
        </Trans>
        </small>
        <Price value={data.attributes.price} />
        <IconButton icon={'shopping-bag'} label={t('article.add_to_cart')} />
      </div>
    </div>
  );
}

Article.displayName = 'Article';

