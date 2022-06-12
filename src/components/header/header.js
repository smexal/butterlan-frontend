import React from 'react';
import mainLogo from 'assets/butterlan-logo.svg';

export function Header() {
  return (
    <header className="header">
      <a className="logo" href="/">
        <img src={mainLogo} style={{ width: '122px', height: '28px' }} />
      </a>
    </header>
  );
}

Header.displayName = 'Header';
