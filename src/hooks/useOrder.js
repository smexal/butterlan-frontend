import { getBearer } from 'lib/authentication';
import { useEffect, useState } from 'react';

export function useOrder(nonce) {
  const [order, setOrder] = useState(false);

  useEffect(() => {
    let isMounted = true;

    if (!nonce) {
      return;
    }

    function fetchOrder() {
      let query = '/api/orders?filters[nonce][$eq]=' + nonce;

      fetch(query, {
        headers: {
          ...getBearer(),
        },
      })
        .then((data) => data.json())
        .then((responseData) => {
          if (!isMounted) {
            return;
          }

          const { data } = responseData;

          if (!data) {
            return;
          }

          if (0 in data) {
            setOrder(data[0].attributes);
          }
        });
    }

    fetchOrder();

    return () => {
      isMounted = false;
    };
  }, [nonce]);

  return { order };
}
