import React from 'react';
import { logout } from 'lib/authentication';
import { IconButton } from 'components/forms/icon-button';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import '../theme/views/profile.scss';

const Profile = () => {
  const { t } = useTranslation();
  let navigate = useNavigate();

  const _logout = () => {
    logout();
    navigate('/');
    toast.success(t('profile.logout_success'));
  };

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
    </div>
  );
};

export default Profile;
