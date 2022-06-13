import React from 'react';
import FeatherIcon from 'feather-icons-react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/icon-button/icon-button';
import { useEvents } from 'hooks/useEvents';
import { useMainNavigation } from 'hooks/useMainNavigation';

export function Header() {
  const { events } = useEvents();
  const { navigation } = useMainNavigation();
  return (
    <header className="header wrapper">
      <nav className="nav">
        <a className="logo" href="/">
          <img src={mainLogo} style={{ width: '122px', height: '28px' }} alt="Butterlan Logo" />
        </a>
        {events.map(({ id, attributes }) => {
          return (
            <IconButton key={id} icon="chevrons-right">
              <span>{attributes.title}</span>
            </IconButton>
          );
        })}
        <div className="links shift-right">
        {navigation.map(({ id, title, path }) => {
          return (
            <a href={`/c/${path}`} key={id}>{title}</a>
          );
        })}
        </div>
        <div className="vertical-line" />
        <div className="links default-margin-left">
          <a href="/">Login</a>
        </div>
        <div className="vertical-line" />
        <div className="links default-margin-left">
          <FeatherIcon icon="bell" size={12} />
        </div>
      </nav>
    </header>
  );
}

Header.displayName = 'Header';
