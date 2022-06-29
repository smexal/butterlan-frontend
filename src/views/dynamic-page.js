import React from 'react';

import { useDynamicPage } from 'hooks/useDynamicPage';
import { useParams } from 'react-router-dom';
import '../theme/views/dynamic-view.scss';

const DynamicPage = () => {
  let { page } = useParams();
  const { content } = useDynamicPage(page);

  return content ? (
    <div className="dynamic-view">
      <div className="wrapper">
        <h1>{content.attributes.title}</h1>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default DynamicPage;
