import { useEffect, useState } from 'react';

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageCount: 1, pageSize: 25, total: 1 });
  useEffect(() => {
    let isMounted = true;

    function fetchEvents() {
      fetch('/api/events')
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
  }, [pagination.page]);

  return { events, pagination, setPagination };
}
