import { getBearer } from 'lib/authentication';

export async function orderUpdate(id, data) {
  var ret = {};
  await fetch('/api/orders/' + id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getBearer(),
    },
    body: JSON.stringify({ data: data }),
  })
    .then((data) => data.json())
    .then((responseData) => {
      ret = responseData;
    });
  return ret;
}

export async function orderConfirm(token) {
  var ret = false;
  await fetch('/api/orders/confirm?order=' + token, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getBearer(),
    },
  })
    .then((data) => data.json())
    .then((responseData) => {
      if (responseData.status == 'order_completed') {
        ret = true;
      }
    });
  return ret;
}
