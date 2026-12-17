import { useState } from 'react';
import { schoolInfo } from '../data/siteContent';

export function SchoolLogo({ size = 'default' }) {
  const [src, setSrc] = useState(schoolInfo.logoPath);

  const handleError = () => {
    if (src !== schoolInfo.logoFallback) {
      setSrc(schoolInfo.logoFallback);
    }
  };

  return (
    <img
      src={src}
      alt={`${schoolInfo.name} logo`}
      onError={handleError}
      className={
        size === 'large' ? 'school-logo-img school-logo-img--large' : 'school-logo-img'
      }
      width={size === 'large' ? 76 : 42}
      height={size === 'large' ? 76 : 42}
      decoding="async"
    />
  );
}
