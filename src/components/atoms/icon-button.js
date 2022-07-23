import React from 'react';
import FeatherIcon from 'feather-icons-react';
import { useNavigate } from 'react-router-dom';

import '../../theme/components/icon-button.scss';
import { Loader } from 'components/atoms/loader';

export function IconButton({
  icon = 'arrow-right',
  target = false,
  onPress = false,
  isLoading = false,
  label = false,
  type = 'default',
  children,
}) {
  let navigate = useNavigate();
  const action = () => {
    if (target) {
      navigate(target);
    } else {
      console.warn('no target for button');
    }
  };

  return (
    <button
      className={`icon-button ${type} ${isLoading ? 'loading' : ''}`}
      onClick={onPress ? onPress : action}>
      {isLoading ? <Loader /> : <></>}
      {label ? <span>{label}</span> : <></>}
      {children}
      <FeatherIcon icon={icon} size={24} />
    </button>
  );
}

IconButton.displayName = 'IconButton';
