import { useEffect, useState } from 'react';
import { subtractWeeks } from 'utils/date';

/**
 *
 * @param {*} type - past/future/all
 * @returns
 */
export function useEvents(
  attr = {
    type: 'all',
    populate: false,
  },
) {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageCount: 1,
    pageSize: 25,
    total: 1,
  });

  useEffect(() => {
    let isMounted = true;

    function fetchEvents() {
      const minusWeeks = subtractWeeks(2);
      let filter = false;
      if (attr.type === 'future') {
        filter = 'filters[start][$gte]=' + minusWeeks.toISOString();
      } else if (attr.type === 'past') {
        filter = 'filters[start][$lte]=' + minusWeeks.toISOString();
      }
      if (filter && attr.populate) {
        filter += '&populate=*';
      }

      fetch(
        '/api/events' +
          (filter ? '?' + filter : attr.populate ? '?populate=*' : ''),
      )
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
  }, [pagination.page, attr.type, attr.populate]);

  return { events, pagination, setPagination };
}
