import React from 'react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/icon-button/icon-button';
import { useEvents } from 'hooks/useEvents';

export function Header() {
  const { events } = useEvents();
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
      </nav>
    </header>
  );
}

Header.displayName = 'Header';
