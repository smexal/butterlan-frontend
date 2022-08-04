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
