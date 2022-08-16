import React from 'react';
import { logout } from 'lib/authentication';
import { IconButton } from 'components/atoms/icon-button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import '../theme/views/profile.scss';
import { useState } from 'react';
import { useEffect } from 'react';

const Profile = () => {
  const location = useLocation();
  const [content, setContent] = useState(<></>);
  const { t } = useTranslation();
  let navigate = useNavigate();

  const _logout = () => {
    logout();
    navigate('/');
    toast.success(t('profile.logout_success'));
  };

  useEffect(() => {
    console.log(location.pathname);
    switch (location.pathname) {
      case '/profile':
        setContent(<p>profile</p>);
        break;

      case '/profile/orders':
        setContent(<p>orders</p>);
        break;

      default:
        break;
    }
  }, [location]);

  return (
    <div className="wrapper view profile">
      <div className="header">
        <h1>Profile</h1>
        <IconButton
          onPress={_logout}
          icon="log-out"
          label={t('profile.logout')}
        />
      </div>
      <div className="content">
        <div className="sidebar">
          <Link to={'/profile'}>General</Link>
          <Link to={'/profile/orders'}>Your Orders</Link>
        </div>
        <div className="content">{content}</div>
      </div>
    </div>
  );
};

export default Profile;
