export function getUser() {
  const user = localStorage.getItem('butterlan-user');
  if (user) {
    return JSON.parse(user);
  }
  return;
}

export function isLoggedIn() {
  const jwt = localStorage.getItem('butterlan-jwt');
  if (jwt) {
    return true;
  }
  return;
}

export function parseJwt(token) {
  var base64Url = token.split('.')[1];
  var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  var jsonPayload = decodeURIComponent(
    window
      .atob(base64)
      .split('')
      .map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join(''),
  );

  return JSON.parse(jsonPayload);
}

export function getBearer() {
  if (isLoggedIn()) {
    return { Authorization: 'Bearer ' + localStorage.getItem('butterlan-jwt') };
  }
  return;
}

export function logout() {
  localStorage.removeItem('butterlan-jwt');
  localStorage.removeItem('butterlan-user');
  window.dispatchEvent(new Event('changeLoginState'));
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
        localStorage.setItem('butterlan-jwt', responseData.jwt);
        localStorage.setItem(
          'butterlan-user',
          JSON.stringify(responseData.user),
        );
        window.dispatchEvent(new Event('changeLoginState'));
        success = true;
      } else {
        logout();
      }
    });
  return success;
}
