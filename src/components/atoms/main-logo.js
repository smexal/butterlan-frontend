import React from 'react';
import mainLogo from 'assets/butterlan-logo.svg';

export function MainLogo() {
  return (
    <img
      src={mainLogo}
      style={{ width: '122px', height: '28px' }}
      alt="Butterlan Logo"
    />
  );
}
