import React from 'react';
import Link from 'next/link';
import FeatherIcon from 'feather-icons-react';
import { IconButton } from 'components/atoms/icon-button';
import { useEvents } from 'hooks/useEvents';
import { useMainNavigation } from 'hooks/useMainNavigation';
import { useTranslation } from 'react-i18next';
import { useUser } from 'hooks/useUser';
import { Indicator } from 'components/atoms/indicator';
import { useCartTotalItems } from 'lib/cart';
import { MainLogo } from 'components/atoms/main-logo';

export function Header() {
  const { t } = useTranslation();
  const { events } = useEvents({ type: 'future' });
  const { navigation } = useMainNavigation();
  const user = useUser();
  const cartTotal = useCartTotalItems();

  return (
    <header className="wrapper">
      <nav className="nav">
        <Link className="logo" href="/">
          <a>
            <MainLogo />
          </a>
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
            <Link href={`/c/${path}`} key={id}>
              {title}
            </Link>
          );
        })}
        <div className="vertical-line" />
        {
          /*isLoggedIn()*/ true ? (
            <Link href="/profile">
              <a>
                <span>{user.username}</span>{' '}
                <FeatherIcon icon="user" size={18} />
              </a>
            </Link>
          ) : (
            <Link href="/login">
              <a>{t('header.login')}</a>
            </Link>
          )
        }
        <div className="vertical-line" />
        <Link href="/cart">
          <a>
            <FeatherIcon icon="shopping-cart" size={18} />
            {cartTotal > 0 && <Indicator value={cartTotal} />}
          </a>
        </Link>
        <div className="vertical-line" />
        <Link href="/notification">
          <a>
            <FeatherIcon icon="bell" size={18} />
          </a>
        </Link>
      </div>
    </header>
  );
}

Header.displayName = 'Header';
