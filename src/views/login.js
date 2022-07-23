import React from 'react';
import { Input } from 'components/atoms/input';
import { IconButton } from 'components/atoms/icon-button';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';

import '../theme/views/login.scss';
import { Link } from 'react-router-dom';
import { login } from 'lib/authentication';
import { Message } from 'components/cards/message';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const { t } = useTranslation();
  let navigate = useNavigate();

  const updateForm = (event) => {
    let data = { ...formData };
    if (event.target.id === 'email') {
      data.email = event.target.value;
    }
    if (event.target.id === 'password') {
      data.password = event.target.value;
    }
    setFormData(data);
  };

  const sendLoginForm = async (event) => {
    if (!isLoading) {
      setIsLoading(true);
      event.preventDefault();
      const success = await login(formData.email, formData.password);
      setIsLoading(false);
      if (!success) {
        setShowError(true);
      } else {
        if (searchParams.get('back')) {
          navigate(decodeURIComponent(searchParams.get('back')));
        } else {
          navigate('/');
        }
        toast.success(t('login.success'));
        setShowError(false);
      }
    }
  };

  return (
    <div className="login wrapper center-flex">
      <div className="center-box">
        <h2>{t('login.title')}</h2>
        {showError ? <Message message={t('login.error')} /> : <></>}
        <form onSubmit={sendLoginForm}>
          <Input
            id="email"
            label={t('base.email_or_username')}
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
            <IconButton
              icon="chevron-right"
              onPress={sendLoginForm}
              isLoading={isLoading}>
              <span>{t('base.login')}</span>
            </IconButton>
          </div>
          <hr />
          <Link to="/register">{t('login.registration_cta')}</Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
