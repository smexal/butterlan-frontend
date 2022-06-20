import { useEffect, useState } from 'react';

export function useSingleEvent({
  slug = false, 
  id = false
}) {
  const [event, setEvent] = useState(false);

  useEffect(() => {
    let isMounted = true;

    function fetchEvent() {
      let query = '/api/events';
      if(slug) {
        query += '?filters[slug]=' + slug + '&populate=*';
      } else if (id) {
        query += '/' + id + '&populate=*';
      }

      fetch(query)
        .then((data) => data.json())
        .then((responseData) => {
          if (!isMounted) {
            return;
          }

          const { data } = responseData;
          if (0 in data) {
            setEvent(data[0].attributes);
          }
        });
    }

    fetchEvent();

    return () => {
      isMounted = false;
    };
  }, [slug, id]);

  return { event };
}
