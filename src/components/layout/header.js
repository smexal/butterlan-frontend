import React, { useEffect, useState } from 'react';
import FeatherIcon from 'feather-icons-react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/forms/icon-button';
import { useEvents } from 'hooks/useEvents';
import { useMainNavigation } from 'hooks/useMainNavigation';
import { Link } from 'react-router-dom';
import { getUser, isLoggedIn } from 'api/authentication';
import { useTranslation } from 'react-i18next';

export function Header() {
  const { t } = useTranslation();
  const { events } = useEvents('future');
  const { navigation } = useMainNavigation();
  const [user, setUser] = useState(getUser());
 
  useEffect(() => {
    window.addEventListener('loginout',((e) => {
      setUser(getUser());
    }));
  }, []);

  return (
    <header className="wrapper">
      <nav className="nav">
        <Link className="logo" to="/">
          <img src={mainLogo} style={{ width: '122px', height: '28px' }} alt="Butterlan Logo" />
        </Link>
        {events.map(({ id, attributes }) => {
          console.log(attributes);
          return (
            <IconButton key={id} icon="chevrons-right" target={`/event/${attributes.slug}`}>
              <span>{attributes.title}</span>
            </IconButton>
          );
        })}
      </nav>
      <div className="right">
        {navigation.map(({ id, title, path }) => {
          return (
            <Link to={`/c/${path}`} key={id}>{title}</Link>
          );
        })}
        <div className="vertical-line" />
        {isLoggedIn() ? <Link to="/profile">{user.username} <FeatherIcon icon="user" size={16} /></Link>: <Link to="/login">{t('header.login')}</Link>}
        <div className="vertical-line" />
        <div className="notifications">
          <FeatherIcon icon="bell" size={16} />
        </div>
      </div>
    </header>
  );
}

Header.displayName = 'Header';
