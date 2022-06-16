import { Input } from 'components/forms/input';
import { IconButton } from 'components/forms/icon-button';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import '../theme/views/login.scss';
import { Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const { t } = useTranslation();

  const updateForm = (event) => {
    let data = {...formData};
    if(event.target.id === "email") {
      data.email = event.target.value;
    }
    if(event.target.id === "password") {
      data.password = event.target.value;
    }
    setFormData(data);
  }

  return (
    <div className="login wrapper center-flex">
      <div className="center-box">
        <h2>{t('login.title')}</h2>
        <Input 
          id="email"
          label={t('base.email')}
          onChange={updateForm}
          data={formData.email}
          icon="mail"
        />
        <Input 
          id="password"
          label={t('base.password')}
          onChange={updateForm}
          data={formData.password}
          type="password"
          icon="lock"
        />
        <div className="spaced-flex vertical-center">
          <Link to="/recover">{t('login.recover_login')}</Link>
          <IconButton icon="chevron-right">
            <span>{t('base.login')}</span>
          </IconButton>
        </div>
        <hr />
        <Link to="/register">{t('login.registration_cta')}</Link>
      </div>
    </div>
  );
};

export default Login;
