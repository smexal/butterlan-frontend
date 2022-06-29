export function getUser() {
  const user = localStorage.getItem('user');
  if (user) {
    return JSON.parse(user);
  }
  return;
}

export function isLoggedIn() {
  const jwt = localStorage.getItem('jwt');
  if (jwt) {
    return true;
  }
  return;
}

export function logout() {
  localStorage.removeItem('jwt');
  localStorage.removeItem('user');
  window.dispatchEvent(new Event('loginout'));
}

export async function login(identifier, password) {
  let success = false;
  await fetch('/api/auth/local', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      identifier: identifier,
      password: password,
    }),
  })
    .then((data) => data.json())
    .then((responseData) => {
      if ('jwt' in responseData) {
        localStorage.setItem('jwt', responseData.jwt);
        localStorage.setItem('user', JSON.stringify(responseData.user));
        window.dispatchEvent(new Event('loginout'));
        success = true;
      } else {
        logout();
      }
    });
  return success;
}
