import { useEffect, useState } from 'react';

export function useMainNavigation() {
  const [navigation, setNavigation] = useState([]);
  useEffect(() => {
    let isMounted = true;

    function fetchNavigation() {
      fetch('/api/navigation/render/1')
        .then((data) => data.json())
        .then((responseData) => {
          if (!isMounted) {
            return;
          }

          setNavigation(responseData);
        });
    }

    fetchNavigation();

    return () => {
      isMounted = false;
    };
  }, []);

  return { navigation };
}
