import { Loader } from 'components/atoms/loader';
import { seatplanLoad, seatplanParse } from 'lib/seatplan';
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';

import lueterkofenFull256 from 'seatplans/lueterkofen-full-256.cfg';

import '../../theme/components/seatplan.scss';

export function Seatplan({ type }) {
  const [plan, setPlan] = useState(false);

  useEffect(() => {
    const _fetch = async () => {
      switch (type) {
        case 'lueterkofen-full-256':
          setPlan(await seatplanLoad(lueterkofenFull256));
          break;
        default:
          setPlan('unknown');
      }
    };
    _fetch();
  }, []);

  return (
    <div className="seatplan">
      {plan ? (
        plan == 'unknown' ? (
          <p>Unable to load seatplan</p>
        ) : (
          <div className="plan-wrap">{seatplanParse(plan)}</div>
        )
      ) : (
        <Loader />
      )}
    </div>
  );
}
