import { IconButton } from 'components/atoms/icon-button';
import React from 'react';
import { t } from 'i18next';

export function LayoutConfirm({ title = '', description = '', target = '/' }) {
  let navigate = () => console.log('fix me');
  return (
    <div className="center-flex">
      <div className="center-box">
        <h1>{title}</h1>
        <p>{description}</p>
        <hr />
        <IconButton
          label={t('base.continue')}
          onPress={() => {
            navigate(target);
          }}
        />
      </div>
    </div>
  );
}
