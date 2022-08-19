import { Input } from 'components/atoms/input';
import React from 'react';
import { t } from 'i18next';
import { useState } from 'react';
import { useEffect } from 'react';

export function Address({
  street_no = '',
  country = '',
  zip = '',
  city = '',
  onUpdate = false,
}) {
  const [formData, setFormData] = useState({
    street_no: street_no,
    zip: zip,
    city: city,
    country: country,
  });

  useEffect(() => {
    if (onUpdate) {
      onUpdate(formData);
    }
  }, [formData]);

  const updateForm = (event) => {
    let data = { ...formData };

    if (event.target.id in data) {
      data[event.target.id] = event.target.value;
    }
    setFormData(data);
  };

  return (
    <div className="form">
      <Input
        id="street_no"
        label={t('profile.street_no')}
        onChange={updateForm}
        data={formData.street_no}
      />
      <div className="two-one-input">
        <Input
          id="zip"
          label={t('profile.zip')}
          autocomplete="postal-code"
          onChange={updateForm}
          data={formData.zip}
        />
        <Input
          id="city"
          label={t('profile.city')}
          autocomplete="address-level2"
          onChange={updateForm}
          data={formData.city}
        />
      </div>
      <Input
        id="country"
        label={t('profile.country')}
        onChange={updateForm}
        data={formData.country}
      />
    </div>
  );
}
