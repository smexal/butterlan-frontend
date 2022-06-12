import React from 'react';
import FeatherIcon from 'feather-icons-react';

export function IconButton({
  icon = 'arrow-right'
}) {
  return (
    <a className="icon-button" href="/">
      <span>ButterLan #14</span>
      <FeatherIcon icon={icon} size={24} />
    </a>
  );
}

IconButton.displayName = 'IconButton';
