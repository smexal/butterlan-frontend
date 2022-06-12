import React from 'react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/icon-button/icon-button';

export function Header() {
  return (
    <header className="header">
      <a className="logo" href="/">
        <img src={mainLogo} style={{ width: '122px', height: '28px' }} />
      </a>
      <IconButton></IconButton>
    </header>
  );
}

Header.displayName = 'Header';
