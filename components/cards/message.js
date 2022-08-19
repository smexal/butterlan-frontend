import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/message.scss';

export function Message({ message = '', type = 'error' }) {
  let icon = <></>;
  switch (type) {
    case 'error':
      icon = <FeatherIcon icon={'alert-triangle'} size={18} />;
      break;
    case 'info':
      icon = <FeatherIcon icon={'info'} size={18} />;
      break;
    default:
      icon = <FeatherIcon icon={'help-circle'} size={18} />;
      break;
  }

  return (
    <div className={`card message ${type === 'error' ? 'error' : ''}`}>
      {icon} <span>{message}</span>
    </div>
  );
}

Message.displayName = 'Message';
