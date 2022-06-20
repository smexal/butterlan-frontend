import React from 'react';
import '../../theme/components/cards.scss';


export function Article({
  data = {}
}) {

  return (
    <div className={`card line article`}>
      <p>Test</p>
    </div>
  );
}

Article.displayName = 'Article';

