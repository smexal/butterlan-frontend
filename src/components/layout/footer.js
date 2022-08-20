import { MainLogo } from 'components/atoms/main-logo';
import React from 'react';

export function Footer() {
  return (
    <footer className="footer wrapper">
      <div className="footer-columns">
        <MainLogo />
        <span>Newsletter anmelden WIP</span>
      </div>
    </footer>
  );
}

Footer.displayName = 'Footer';
