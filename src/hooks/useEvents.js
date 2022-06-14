import { useEffect, useState } from 'react';

export function useEvents(filter) {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageCount: 1, pageSize: 25, total: 1 });

  useEffect(() => {
    let isMounted = true;

    function fetchEvents() {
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
  }, [pagination.page, filter]);

  return { events, pagination, setPagination };
}
