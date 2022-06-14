import { useEffect, useState } from 'react';
import { subtractWeeks } from 'utils/date';

/**
 * 
 * @param {*} type - past/future/all
 * @returns 
 */
export function useEvents(type) {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageCount: 1, pageSize: 25, total: 1 });

  useEffect(() => {
    let isMounted = true;

    function fetchEvents() {
      const minusWeeks = subtractWeeks(2);
      let filter = false;
      if(type === 'future') {
        filter = 'filters[start][$gte]=' + minusWeeks.toISOString();
      } else if (type === 'past' ) {
        filter = 'filters[start][$lte]=' + minusWeeks.toISOString();
      }

      fetch('/api/events' + (filter ? '?' + filter : ''))
        .then((data) => data.json())
        .then((responseData) => {
          if (!isMounted) {
            return;
          }

          const { data, meta } = responseData;
          setEvents(data);
          setPagination(meta.pagination);
        });
    }

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, [pagination.page, type]);

  return { events, pagination, setPagination };
}
