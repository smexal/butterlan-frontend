import { getBearer } from 'lib/authentication';

export async function userUpdate(userData) {
  const validKeys = ['birthdate', 'street_no', 'zip', 'country', 'city'];
  var invalidKeys = [];

  for (const [key] of Object.entries(userData)) {
    if (!validKeys.includes(key)) {
      invalidKeys.push(key);
    }
  }

  if (invalidKeys.length > 0) {
    console.error('Invalid fields: ' + invalidKeys.join(', '));
    return;
  }

  await fetch('/api/users-permissions/me', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getBearer(),
    },
    body: JSON.stringify(userData),
  })
    .then((data) => data.json())
    .then((responseData) => {
      console.log(responseData);
    });
}
