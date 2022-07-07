import { getUser } from 'lib/authentication';
import { useEffect, useState } from 'react';

export function useUser() {
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    window.addEventListener('changeLoginState', () => {
      setUser(getUser());
    });
  }, []);

  return { user };
}
