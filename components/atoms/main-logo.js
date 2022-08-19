import React from 'react';
import Image from 'next/image';

export function MainLogo() {
  return (
    <Image
      src="/butterlan-logo.svg"
      height="28"
      width="122"
      alt="Butterlan Logo"
    />
  );
}
