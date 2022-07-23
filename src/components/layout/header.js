import React from 'react';
import FeatherIcon from 'feather-icons-react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/atoms/icon-button';
import { useEvents } from 'hooks/useEvents';
import { useMainNavigation } from 'hooks/useMainNavigation';
import { Link } from 'react-router-dom';
import { isLoggedIn } from 'lib/authentication';
import { useTranslation } from 'react-i18next';
import { useUser } from 'hooks/useUser';
import { Indicator } from 'components/atoms/indicator';
import { useCartTotalItems } from 'lib/cart';

export function Header() {
  const { t } = useTranslation();
  const { events } = useEvents({ type: 'future' });
  const { navigation } = useMainNavigation();
  const { user } = useUser();
  const cartTotal = useCartTotalItems();

  return (
    <header className="wrapper">
      <nav className="nav">
        <Link className="logo" to="/">
          <img
            src={mainLogo}
            style={{ width: '122px', height: '28px' }}
            alt="Butterlan Logo"
          />
        </Link>
        {events.map(({ id, attributes }) => {
          return (
            <IconButton
              key={id}
              icon="chevrons-right"
              target={`/event/${attributes.slug}`}>
              <span>{attributes.title}</span>
            </IconButton>
          );
        })}
      </nav>
      <div className="right">
        {navigation.map(({ id, title, path }) => {
          return (
            <Link to={`/c/${path}`} key={id}>
              {title}
            </Link>
          );
        })}
        <div className="vertical-line" />
        {isLoggedIn() ? (
          <Link to="/profile">
            <span>{user.username}</span> <FeatherIcon icon="user" size={18} />
          </Link>
        ) : (
          <Link to="/login">{t('header.login')}</Link>
        )}
        <div className="vertical-line" />
        <Link to="/cart">
          <FeatherIcon icon="shopping-cart" size={18} />
          {cartTotal > 0 ? <Indicator value={cartTotal} /> : <></>}
        </Link>
        <div className="vertical-line" />
        <Link to="/notification">
          <FeatherIcon icon="bell" size={18} />
        </Link>
      </div>
    </header>
  );
}

Header.displayName = 'Header';
