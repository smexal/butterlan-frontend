import React from 'react';
import FeatherIcon from 'feather-icons-react';

export function IconButton({ icon = 'arrow-right', children }) {
  return (
    <a className="icon-button" href="/">
      {children}
      <FeatherIcon icon={icon} size={24} />
    </a>
  );
}

IconButton.displayName = 'IconButton';
