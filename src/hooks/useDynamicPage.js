import { useEffect, useState } from 'react';

export function useDynamicPage(path) {
  const [content, setPageContent] = useState(false);
  useEffect(() => {
    let isMounted = true;

    function fetchDynamicPage() {
      fetch('/api/navigation/render/1?path=/' + path)
        .then((data) => data.json())
        .then((responseData) => {
          if (typeof responseData[0] === 'undefined') {
            return;
          }
          fetch('/api/pages/' + responseData[0].related.id + '?populate=*')
            .then((data) => data.json())
            .then((responseData) => {
              if (!isMounted) {
                return;
              }
              setPageContent(responseData.data);
            });
        });
    }

    fetchDynamicPage();

    return () => {
      isMounted = false;
    };
  }, [path]);

  return { content };
}
