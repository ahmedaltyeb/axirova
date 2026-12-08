import React from 'react';
import logoDark from '../assets/icons/axirova-logo-horizontal.png';
import logoLight from '../assets/icons/axirova-logo-horizontal-light.png';
import wordmarkWhite from '../assets/icons/axirova-wordmark-white.svg';
import wordmarkNavy from '../assets/icons/axirova-wordmark-navy.svg';

export default function BrandLogo({ height = 44, maxWidth, className = '', variant = 'full' }) {
  const wordmark = variant === 'wordmark';
  const sharedStyle = {
    height: wordmark ? 'auto' : `${height}px`,
    width: wordmark ? '100%' : 'auto',
    maxWidth,
    objectFit: 'contain',
  };

  return (
    <span className={`brand-logo ${wordmark ? 'brand-logo--wordmark' : ''} ${className}`.trim()}>
      <img
        className="brand-logo__dark"
        src={wordmark ? wordmarkWhite : logoDark}
        alt={wordmark ? 'AXIROVA' : 'AXIROVA — AI Solutions & Quality Assurance'}
        style={sharedStyle}
      />
      <img
        className="brand-logo__light"
        src={wordmark ? wordmarkNavy : logoLight}
        alt=""
        aria-hidden="true"
        style={sharedStyle}
      />
    </span>
  );
}
