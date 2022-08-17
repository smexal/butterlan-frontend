import React from 'react';
import { logout } from 'lib/authentication';
import { IconButton } from 'components/atoms/icon-button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import '../theme/views/profile.scss';
import { useState } from 'react';
import { useEffect } from 'react';
import Sidebar from 'components/layout/sidebar';

const Profile = () => {
  const location = useLocation();
  const [content, setContent] = useState(<></>);
  const [current, setCurrent] = useState('profile');
  const { t } = useTranslation();
  let navigate = useNavigate();

  const _logout = () => {
    logout();
    navigate('/');
    toast.success(t('profile.logout_success'));
  };

  useEffect(() => {
    switch (location.pathname) {
      case '/profile':
        setCurrent('profile');
        setContent(<p>profile</p>);
        break;

      case '/profile/orders':
        setCurrent('orders');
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
        <Sidebar
          content={
            <>
              <Link
                to={'/profile'}
                className={current == 'profile' ? 'active' : ''}>
                {t('profile.overview')}
              </Link>
              <Link
                to={'/profile/orders'}
                className={current == 'orders' ? 'active' : ''}>
                {t('profile.orders')}
              </Link>
            </>
          }
        />
        <div className="content">{content}</div>
      </div>
    </div>
  );
};

export default Profile;
