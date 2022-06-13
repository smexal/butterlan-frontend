import React from 'react';
import mainLogo from 'assets/butterlan-logo.svg';
import { IconButton } from 'components/icon-button/icon-button';

export function Header() {
  return (
    <header className="header wrapper">
      <a className="logo" href="/">
        <img src={mainLogo} style={{ width: '122px', height: '28px' }} alt="Butterlan Logo" />
      </a>
      <IconButton icon="chevrons-right">
        <div>
          <span>ButterLan</span>
          <span className="primary">#14</span>
        </div>
      </IconButton>
    </header>
  );
}

Header.displayName = 'Header';
