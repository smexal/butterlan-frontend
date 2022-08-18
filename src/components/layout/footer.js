import { MainLogo } from 'components/atoms/main-logo';
import React from 'react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <MainLogo />
      </div>
    </footer>
  );
}

Footer.displayName = 'Footer';
