import { useEffect, useState } from 'react';

export function useDynamicPage(pageId) {
  const [page, setPageContent] = useState([]);
  useEffect(() => {
    let isMounted = true;

    function fetchNavigation() {
      fetch('/api/pages/' + pageId)
        .then((data) => data.json())
        .then((responseData) => {
          if (!isMounted) {
            return;
          }

          setPageContent(responseData);
        });
    }

    fetchNavigation();

    return () => {
      isMounted = false;
    };
  }, []);

  return { page };
}
