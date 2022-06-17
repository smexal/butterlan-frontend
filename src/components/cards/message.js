import React from 'react';
import FeatherIcon from 'feather-icons-react';
import '../../theme/components/message.scss';


export function Message({
  message = '',
  type = 'error'
}) {
  let icon = <></>;
  if(type === 'error') {
    icon = <FeatherIcon icon={"alert-triangle"} size={18} />
  }

  return (
    <div className={`card message ${type === 'error' ? 'error' : ''}`}>
      {icon} <span>{message}</span>
    </div>
  );
}

Message.displayName = 'Message';

