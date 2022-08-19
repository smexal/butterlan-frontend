import { getUser } from 'lib/authentication';
import { useEffect, useState } from 'react';

export function useUser() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const __fetch = async () => {
      var user = await getUser();
      setUser(user);
    };
    __fetch();
  }, []);

  useEffect(() => {
    window.addEventListener('changeLoginState', () => {
      const __fetch = async () => {
        var user = await getUser();
        setUser(user);
      };
      __fetch();
    });
  }, []);

  return user;
}
