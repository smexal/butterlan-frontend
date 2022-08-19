import React from 'react';
import { useRouter } from '/next/router';

import { useDynamicPage } from 'hooks/useDynamicPage';

const DynamicPage = () => {
  const router = useRouter();
  const { page } = router.query;
  const { content } = useDynamicPage(page);

  return (
    <>
      {content && (
        <div className="dynamic-view">
          <div className="wrapper">
            <h1>{content.attributes.title}</h1>
          </div>
        </div>
      )}
    </>
  );
};

export default DynamicPage;
