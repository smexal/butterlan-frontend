import { Price } from 'components/atoms/price';
import React from 'react';

import '../../theme/components/cards.scss';

export function CardArticleNoAction({ article }) {
  return (
    <div className="card-flat article no-action">
      <span className="descriptor">
        <span className="amount strong">{article.amount}x</span>
        {article.attributes.title}&nbsp;&nbsp;&nbsp;
        <Price value={article.attributes.price} />
      </span>
      <Price value={article.attributes.price * article.amount} />
    </div>
  );
}
