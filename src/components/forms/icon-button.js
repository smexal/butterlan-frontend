import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { useNavigate } from "react-router-dom";

import "../../theme/components/icon-button.scss";

export function IconButton({
  icon = 'arrow-right',
  target = false, 
  onPress = false,
  children
}) {
  let navigate = useNavigate();
  const action = () => {
    if (target) {
      navigate(target);
    } else {
      console.warn('no target for button');
    }
  }

  return (
    <button className="icon-button" onClick={onPress ? onPress : action}>
      {children}
      <FeatherIcon icon={icon} size={24} />
    </button>
  );
}

IconButton.displayName = 'IconButton';
