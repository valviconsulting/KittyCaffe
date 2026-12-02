import React, { useId } from 'react';
import { CAFE_ASSETS } from '../../config/assets';

export const LogoCatCupSvg: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`lg-bg-${uid}`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF1F4" />
          <stop offset="65%" stopColor="#F8CDD7" />
          <stop offset="100%" stopColor="#E6A1B3" />
        </radialGradient>
        <linearGradient id={`lg-cup-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F2E3D0" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="78%" stopColor="#FAF0E2" />
          <stop offset="100%" stopColor="#DFC6AA" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#lg-bg-${uid})`} stroke="#C97F94" strokeWidth="2.2" />
      <path d="M17 24 L21 12 L29 20 Z" fill={`url(#lg-cup-${uid})`} stroke="#7A4929" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M19.5 21 L21.4 15 L25.6 19.5 Z" fill="#F2AEBE" />
      <path d="M45 24 L41 12 L33 20 Z" fill={`url(#lg-cup-${uid})`} stroke="#7A4929" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M42.5 21 L40.6 15 L36.4 19.5 Z" fill="#F2AEBE" />
      <rect x="15" y="21" width="32" height="27" rx="11" fill={`url(#lg-cup-${uid})`} stroke="#7A4929" strokeWidth="2.3" />
      <path d="M47 27 C54 27 54 39 47 39" fill="none" stroke="#7A4929" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="25" cy="34" r="2.2" fill="#4A2B18" />
      <circle cx="24.3" cy="33.2" r="0.7" fill="#FFFFFF" />
      <circle cx="37" cy="34" r="2.2" fill="#4A2B18" />
      <circle cx="36.3" cy="33.2" r="0.7" fill="#FFFFFF" />
      <path d="M28 38 Q31 41 34 38" fill="none" stroke="#7A4929" strokeWidth="1.9" strokeLinecap="round" />
      <ellipse cx="21" cy="37" rx="2.6" ry="1.4" fill="#F49CB1" opacity="0.75" />
      <ellipse cx="41" cy="37" rx="2.6" ry="1.4" fill="#F49CB1" opacity="0.75" />
    </svg>
  );
};

export const FishCoinSvg: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`fc-g-${uid}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF5BE" />
          <stop offset="55%" stopColor="#F8C84F" />
          <stop offset="100%" stopColor="#C98319" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="15.8" fill={`url(#fc-g-${uid})`} stroke="#9F6512" strokeWidth="2" />
      <circle cx="18" cy="18" r="12.2" fill="#FFE89C" stroke="#D18E22" strokeWidth="1.1" strokeDasharray="2.2 1.8" />
      <ellipse cx="16" cy="18.2" rx="6.8" ry="4.5" fill="#C97A14" />
      <path d="M21.8 18.2 L26.8 13.6 L26.8 22.8 Z" fill="#C97A14" />
      <ellipse cx="15.2" cy="16.8" rx="3.4" ry="1.3" fill="#FFDC7D" opacity="0.7" />
      <circle cx="12.8" cy="17.2" r="1.2" fill="#FFFDF4" />
    </svg>
  );
};

export const PawBadgeSvg: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <ellipse cx="16" cy="20" rx="7" ry="5.5" fill="#EA7F9B" />
    <circle cx="8" cy="12" r="3" fill="#EA7F9B" />
    <circle cx="13.5" cy="8.5" r="3.2" fill="#EA7F9B" />
    <circle cx="19.5" cy="8.5" r="3.2" fill="#EA7F9B" />
    <circle cx="24.5" cy="12" r="3" fill="#EA7F9B" />
    <ellipse cx="14.5" cy="18.4" rx="2.6" ry="1.2" fill="#FFD3DF" opacity="0.65" />
  </svg>
);

/** Cozy woven rattan / lace doily coaster placed under cups, tall glasses, and plates */
export const BaristaCoasterSvg: React.FC<{
  tint?: 'cream' | 'sage' | 'blush';
  className?: string;
}> = ({ tint = 'cream', className = 'w-32 h-8' }) => {
  const fillOuter =
    tint === 'sage' ? '#DFEFE3' : tint === 'blush' ? '#FBE5EC' : '#F3DFC1';
  const fillInner =
    tint === 'sage' ? '#EEF7F0' : tint === 'blush' ? '#FFF2F6' : '#FAF0DC';
  const stroke =
    tint === 'sage' ? '#84AE90' : tint === 'blush' ? '#C98A9C' : '#B68A5C';

  return (
    <svg viewBox="0 0 180 44" className={className} aria-hidden="true">
      <ellipse cx="90" cy="28" rx="80" ry="13" fill="#6E4728" opacity="0.16" />
      <ellipse
        cx="90"
        cy="23"
        rx="80"
        ry="14"
        fill={fillOuter}
        stroke={stroke}
        strokeWidth="2"
        strokeDasharray="6 3"
      />
      <ellipse
        cx="90"
        cy="23"
        rx="68"
        ry="10.5"
        fill={fillInner}
        stroke={stroke}
        strokeWidth="1.4"
        opacity="0.9"
      />
      <ellipse
        cx="90"
        cy="23"
        rx="54"
        ry="7.5"
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.65"
      />
    </svg>
  );
};

/**
 * Hand-shaded realistic painterly ingredient icons with multi-stop gradients,
 * specular highlights, glass/ceramic gloss, citrus segments, and organic textures.
 */
export const IngredientIconSvg: React.FC<{
  type: string;
  className?: string;
}> = ({ type, className = 'w-6 h-6 shrink-0' }) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.ingredients[type];
  if (rasterSrc) {
    const webpSrc = rasterSrc.endsWith('.png')
      ? rasterSrc.replace(/\.png$/, '.webp')
      : null;
    return (
      <picture className={`inline-block shrink-0 ${className}`} aria-hidden="true">
        {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
        <img
          src={rasterSrc}
          alt=""
          className="h-full w-full object-contain"
          draggable={false}
          decoding="async"
        />
      </picture>
    );
  }
  switch (type) {
    case 'espresso':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-esp-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4F2A16" />
              <stop offset="35%" stopColor="#864F2E" />
              <stop offset="100%" stopColor="#3B1D0D" />
            </linearGradient>
          </defs>
          <ellipse cx="14" cy="27" rx="9" ry="2.2" fill="#5A361C" opacity="0.24" />
          <path d="M5.5 11 L22.5 11 L21 24.5 Q20.5 27 14 27 Q7.5 27 7 24.5 Z" fill={`url(#ig-esp-${uid})`} stroke="#3F2110" strokeWidth="1.5" />
          <ellipse cx="14" cy="11.2" rx="8.4" ry="2.6" fill="#C78A52" stroke="#5E351A" strokeWidth="1.2" />
          <ellipse cx="12.6" cy="11" rx="4" ry="1" fill="#F0C897" opacity="0.7" />
          <path d="M22.2 14 C27.2 14 27.2 21.8 21.6 21.8" fill="none" stroke="#4D2914" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M10.5 6.8 Q12.2 3.8 14 6.5 M15.5 6 Q17.2 3.2 18.8 6" fill="none" stroke="#BA8863" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'hotWater':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-wat-${uid}`} cx="36%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#EAF9FF" />
              <stop offset="52%" stopColor="#94DAF2" />
              <stop offset="100%" stopColor="#4B9AB7" />
            </radialGradient>
          </defs>
          <path d="M16 4.5 C16 4.5 7.5 15 7.5 21 A8.5 8.5 0 0 0 24.5 21 C24.5 15 16 4.5 16 4.5 Z" fill={`url(#ig-wat-${uid})`} stroke="#397D97" strokeWidth="1.6" />
          <path d="M12.2 19.5 A3.8 3.8 0 0 0 15.8 24.2" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.88" />
          <ellipse cx="13.5" cy="15" rx="1.6" ry="2.8" transform="rotate(14 13.5 15)" fill="#FFFFFF" opacity="0.72" />
        </svg>
      );
    case 'warmMilk':
    case 'coldMilk':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-mlk-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E6EDF2" />
              <stop offset="35%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D3DFE8" />
            </linearGradient>
          </defs>
          <path d="M11 5.5 L21 5.5 L24.5 11.5 L24.5 27.5 L7.5 27.5 L7.5 11.5 Z" fill={`url(#ig-mlk-${uid})`} stroke="#6B8CA2" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="8.2" y="14.8" width="15.6" height="7" fill={type === 'coldMilk' ? '#95D5F2' : '#F3CFA2'} />
          <line x1="11" y1="11.5" x2="21" y2="11.5" stroke="#B6CAD8" strokeWidth="1.2" />
          <line x1="10.2" y1="13" x2="10.2" y2="25.5" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.8" />
        </svg>
      );
    case 'foam':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-fm-${uid}`} cx="38%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#FFF7F0" />
              <stop offset="100%" stopColor="#E8D2C6" />
            </radialGradient>
          </defs>
          <path d="M6.5 23 A5.2 5.2 0 0 1 8.8 12.6 A6.4 6.4 0 0 1 21.4 11.2 A5.2 5.2 0 0 1 25 23 Z" fill={`url(#ig-fm-${uid})`} stroke="#BC8F9C" strokeWidth="1.6" />
          <path d="M11 14 Q15.5 10.5 20.5 13.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
          <circle cx="11.5" cy="19.5" r="1.2" fill="#E6C9BC" opacity="0.55" />
          <circle cx="19.5" cy="18.5" r="1.5" fill="#E6C9BC" opacity="0.5" />
        </svg>
      );
    case 'cocoa':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-coc-${uid}`} cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#BA7A52" />
              <stop offset="58%" stopColor="#7C4527" />
              <stop offset="100%" stopColor="#4A2411" />
            </radialGradient>
          </defs>
          <ellipse cx="16" cy="17" rx="10.8" ry="7.4" transform="rotate(-14 16 17)" fill={`url(#ig-coc-${uid})`} stroke="#4A2411" strokeWidth="1.6" />
          <path d="M7.5 19.2 Q16 13.5 24.5 14.8" fill="none" stroke="#E0A880" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="12.5" cy="13.5" rx="3.4" ry="1.3" transform="rotate(-16 12.5 13.5)" fill="#EAB892" opacity="0.55" />
        </svg>
      );
    case 'cinnamon':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-cin-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E69E5D" />
              <stop offset="55%" stopColor="#B8662B" />
              <stop offset="100%" stopColor="#7B3D12" />
            </linearGradient>
          </defs>
          <g transform="rotate(-24 16 16)">
            <rect x="5" y="13" width="22" height="6.2" rx="3" fill={`url(#ig-cin-${uid})`} stroke="#6B3410" strokeWidth="1.4" />
            <line x1="8" y1="15.2" x2="24" y2="15.2" stroke="#F6C38E" strokeWidth="1" opacity="0.7" />
          </g>
          <g transform="rotate(24 16 16)">
            <rect x="5" y="13" width="22" height="6.2" rx="3" fill={`url(#ig-cin-${uid})`} stroke="#6B3410" strokeWidth="1.4" />
            <line x1="8" y1="15.2" x2="24" y2="15.2" stroke="#F6C38E" strokeWidth="1" opacity="0.7" />
          </g>
        </svg>
      );
    case 'marshmallow':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-m1-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EFE1D6" />
            </linearGradient>
            <linearGradient id={`ig-m2-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFEBF0" />
              <stop offset="100%" stopColor="#F2B8C8" />
            </linearGradient>
          </defs>
          <rect x="4.5" y="13" width="12.5" height="11.5" rx="4.2" fill={`url(#ig-m1-${uid})`} stroke="#BA958C" strokeWidth="1.5" />
          <ellipse cx="10.8" cy="15.6" rx="4.5" ry="1.6" fill="#FFFFFF" opacity="0.88" />
          <rect x="14.5" y="8.5" width="12.5" height="11.5" rx="4.2" fill={`url(#ig-m2-${uid})`} stroke="#BD7B90" strokeWidth="1.5" />
          <ellipse cx="20.8" cy="11.1" rx="4.5" ry="1.6" fill="#FFFFFF" opacity="0.75" />
        </svg>
      );
    case 'matcha':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-mt-${uid}`} cx="40%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#B8E49E" />
              <stop offset="65%" stopColor="#72AE5A" />
              <stop offset="100%" stopColor="#467A37" />
            </radialGradient>
          </defs>
          <path d="M5 13.5 L27 13.5 C26 22.5 22 26.5 16 26.5 C10 26.5 6 22.5 5 13.5 Z" fill="#FAF2E4" stroke="#6B472E" strokeWidth="1.6" />
          <ellipse cx="16" cy="13.5" rx="11" ry="4.2" fill={`url(#ig-mt-${uid})`} stroke="#3B6E2E" strokeWidth="1.4" />
          <ellipse cx="13.8" cy="12.8" rx="4.6" ry="1.5" fill="#DAF2CB" opacity="0.85" />
          <path d="M19.5 9.2 Q23.8 4.8 27.4 7.2 Q24.8 11.4 19.5 9.2 Z" fill="#63A34E" stroke="#36662B" strokeWidth="1.2" />
        </svg>
      );
    case 'ice':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-ice-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#C8F0FD" />
              <stop offset="100%" stopColor="#7DC9E4" />
            </linearGradient>
          </defs>
          <rect x="5.5" y="12.5" width="12.5" height="12.5" rx="3.2" fill={`url(#ig-ice-${uid})`} stroke="#519FBA" strokeWidth="1.5" />
          <path d="M7.5 14.5 L15 14.5 L7.5 21 Z" fill="#FFFFFF" opacity="0.65" />
          <rect x="13.8" y="6.8" width="12.5" height="12.5" rx="3.2" fill={`url(#ig-ice-${uid})`} stroke="#519FBA" strokeWidth="1.5" />
          <path d="M15.8 8.8 L23.5 8.8 L15.8 15.5 Z" fill="#FFFFFF" opacity="0.72" />
        </svg>
      );
    case 'soda':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-sd-${uid}`} cx="34%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#BDF2E0" />
              <stop offset="100%" stopColor="#58B696" />
            </radialGradient>
          </defs>
          <circle cx="11.5" cy="21" r="5.5" fill={`url(#ig-sd-${uid})`} stroke="#459F80" strokeWidth="1.4" />
          <circle cx="9.8" cy="19.2" r="1.6" fill="#FFFFFF" opacity="0.88" />
          <circle cx="21.2" cy="14" r="4.4" fill={`url(#ig-sd-${uid})`} stroke="#459F80" strokeWidth="1.4" />
          <circle cx="19.8" cy="12.6" r="1.3" fill="#FFFFFF" opacity="0.88" />
          <circle cx="14" cy="8.5" r="3" fill={`url(#ig-sd-${uid})`} stroke="#459F80" strokeWidth="1.3" />
          <circle cx="13" cy="7.5" r="0.9" fill="#FFFFFF" opacity="0.88" />
        </svg>
      );
    case 'orangeJuice':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-or-${uid}`} cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#FFE18A" />
              <stop offset="65%" stopColor="#FA9C28" />
              <stop offset="100%" stopColor="#C9680C" />
            </radialGradient>
          </defs>
          <circle cx="16" cy="16" r="11" fill={`url(#ig-or-${uid})`} stroke="#B85D0A" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="8.2" fill="#FFF3D1" />
          <circle cx="16" cy="16" r="7.2" fill="#FFA834" />
          <g stroke="#FFF3D1" strokeWidth="1.3">
            <line x1="16" y1="8.8" x2="16" y2="23.2" />
            <line x1="8.8" y1="16" x2="23.2" y2="16" />
            <line x1="11" y1="11" x2="21" y2="21" />
            <line x1="21" y1="11" x2="11" y2="21" />
          </g>
          <circle cx="16" cy="16" r="1.6" fill="#FFF7DF" />
        </svg>
      );
    case 'strawberrySyrup':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-sb-${uid}`} cx="36%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FF96AE" />
              <stop offset="55%" stopColor="#E6466B" />
              <stop offset="100%" stopColor="#A62040" />
            </radialGradient>
          </defs>
          <path d="M16 27.5 C8.8 23.2 6.8 15.2 10 11 C13 7.8 19 7.8 22 11 C25.2 15.2 23.2 23.2 16 27.5 Z" fill={`url(#ig-sb-${uid})`} stroke="#951F3C" strokeWidth="1.5" />
          <g fill="#FFE8A8" opacity="0.9">
            <circle cx="12.5" cy="15.2" r="0.9" />
            <circle cx="16" cy="17.2" r="0.9" />
            <circle cx="19.5" cy="15.2" r="0.9" />
            <circle cx="14" cy="21" r="0.9" />
            <circle cx="18" cy="21" r="0.9" />
          </g>
          <path d="M10.5 9.6 L14.5 11.4 L16 8 L17.5 11.4 L21.5 9.6 L18.5 12.6 L13.5 12.6 Z" fill="#4BA86B" stroke="#286E41" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'mint':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-mn-${uid}`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#9CE8B9" />
              <stop offset="60%" stopColor="#49B476" />
              <stop offset="100%" stopColor="#267346" />
            </radialGradient>
          </defs>
          <g transform="rotate(-34 12.5 18.5)">
            <ellipse cx="12.5" cy="18.5" rx="8" ry="4.6" fill={`url(#ig-mn-${uid})`} stroke="#246A41" strokeWidth="1.4" />
            <line x1="6.5" y1="18.5" x2="18.5" y2="18.5" stroke="#C5F5D6" strokeWidth="1.1" />
          </g>
          <g transform="rotate(26 20 14)">
            <ellipse cx="20" cy="14" rx="8" ry="4.6" fill={`url(#ig-mn-${uid})`} stroke="#246A41" strokeWidth="1.4" />
            <line x1="14" y1="14" x2="26" y2="14" stroke="#C5F5D6" strokeWidth="1.1" />
          </g>
        </svg>
      );
    case 'lemon':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-lm-${uid}`} cx="36%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFF7A8" />
              <stop offset="65%" stopColor="#F8D83C" />
              <stop offset="100%" stopColor="#C9A214" />
            </radialGradient>
          </defs>
          <circle cx="16" cy="16" r="11" fill={`url(#ig-lm-${uid})`} stroke="#B28E12" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="8.2" fill="#FFFDF0" />
          <circle cx="16" cy="16" r="7.2" fill="#FCE768" />
          <g stroke="#FFFDF0" strokeWidth="1.3">
            <line x1="16" y1="8.8" x2="16" y2="23.2" />
            <line x1="8.8" y1="16" x2="23.2" y2="16" />
            <line x1="11" y1="11" x2="21" y2="21" />
            <line x1="21" y1="11" x2="11" y2="21" />
          </g>
          <circle cx="16" cy="16" r="1.5" fill="#FFFDF5" />
        </svg>
      );
    case 'iceCream':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`ig-ic-${uid}`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="58%" stopColor="#FDEAB8" />
              <stop offset="100%" stopColor="#DFBA6E" />
            </radialGradient>
          </defs>
          <path d="M10 17.5 L16 28.8 L22 17.5 Z" fill="#DDA05B" stroke="#9B6229" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12.5 21 L18.5 23 M13.5 24.5 L17.5 26" stroke="#B57535" strokeWidth="1" opacity="0.65" />
          <circle cx="16" cy="12.5" r="8.2" fill={`url(#ig-ic-${uid})`} stroke="#BE9144" strokeWidth="1.5" />
          <ellipse cx="13.2" cy="9.8" rx="3" ry="1.6" transform="rotate(-24 13.2 9.8)" fill="#FFFFFF" opacity="0.82" />
        </svg>
      );
    case 'whippedCream':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`ig-wc-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#ECDAD0" />
            </linearGradient>
          </defs>
          <ellipse cx="16" cy="22.5" rx="10.2" ry="4.6" fill={`url(#ig-wc-${uid})`} stroke="#C4A090" strokeWidth="1.5" />
          <ellipse cx="16" cy="16.5" rx="7.6" ry="4.2" fill={`url(#ig-wc-${uid})`} stroke="#C4A090" strokeWidth="1.5" />
          <path d="M12.5 13.5 Q16 5.2 19.5 13.5 Z" fill={`url(#ig-wc-${uid})`} stroke="#C4A090" strokeWidth="1.4" />
          <circle cx="16" cy="6.8" r="2.1" fill="#E34B6D" stroke="#8C233B" strokeWidth="0.9" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="8" fill="#FADADD" />
        </svg>
      );
  }
};
