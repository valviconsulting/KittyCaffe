import React, { useId } from 'react';
import type {
  PlacedSticker,
  PreparedDrink,
  StickerId,
  TakeawayDecoration,
} from '../../types/game';

/**
 * Rich realistic die-cut glossy vinyl sticker artwork in a 48×48 coordinate space.
 * Rendered natively inside both palette buttons (`StickerIconSvg`) AND directly inside
 * the Takeaway Cup `<svg>` so placed stickers NEVER drift, clip, or disappear on any viewport!
 */
const StickerArtworkGroup: React.FC<{
  stickerId: StickerId;
  uid: string;
}> = ({ stickerId, uid }) => {
  const isRare =
    stickerId === 'mushroom' ||
    stickerId === 'moon_cat' ||
    stickerId === 'clover' ||
    stickerId === 'butterfly' ||
    stickerId === 'pinecone';

  return (
    <g>
      <defs>
        <radialGradient id={`st-bg-${uid}`} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor={isRare ? '#FFF7DE' : '#FCF6EC'} />
          <stop offset="100%" stopColor={isRare ? '#F3D99B' : '#E6D4BF'} />
        </radialGradient>
        <linearGradient id={`st-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE998" />
          <stop offset="48%" stopColor="#E1A538" />
          <stop offset="100%" stopColor="#A96F17" />
        </linearGradient>
        <linearGradient id={`st-gloss-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`st-pink-${uid}`} cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFB8CC" />
          <stop offset="55%" stopColor="#EC7496" />
          <stop offset="100%" stopColor="#BC4568" />
        </radialGradient>
        <radialGradient id={`st-cat-${uid}`} cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE1B6" />
          <stop offset="60%" stopColor="#E8A96B" />
          <stop offset="100%" stopColor="#B8763C" />
        </radialGradient>
        <radialGradient id={`st-leaf-${uid}`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#A2E3B3" />
          <stop offset="60%" stopColor="#56AD70" />
          <stop offset="100%" stopColor="#2F7244" />
        </radialGradient>
        <radialGradient id={`st-red-${uid}`} cx="36%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#F58574" />
          <stop offset="58%" stopColor="#D94D3F" />
          <stop offset="100%" stopColor="#992A20" />
        </radialGradient>
      </defs>

      {/* Soft contact shadow + vinyl die-cut backing */}
      <circle cx="24" cy="25.2" r="20.6" fill="#4A2B18" opacity="0.22" />
      <circle
        cx="24"
        cy="24"
        r="20.8"
        fill={`url(#st-bg-${uid})`}
        stroke={isRare ? `url(#st-gold-${uid})` : '#E2CEB8'}
        strokeWidth={isRare ? '2.8' : '1.9'}
      />
      <circle
        cx="24"
        cy="24"
        r="18.2"
        fill="none"
        stroke={isRare ? '#F3CE74' : '#FFFDF9'}
        strokeWidth="0.9"
        opacity="0.7"
      />

      {stickerId === 'paw' && (
        <g>
          <g fill={`url(#st-pink-${uid})`} stroke="#7D354C" strokeWidth="1.2">
            <ellipse cx="24" cy="29.5" rx="8.6" ry="6.6" />
            <ellipse cx="13.8" cy="20" rx="3.4" ry="4" transform="rotate(-18 13.8 20)" />
            <ellipse cx="20.4" cy="15.2" rx="3.5" ry="4.2" transform="rotate(-6 20.4 15.2)" />
            <ellipse cx="27.6" cy="15.2" rx="3.5" ry="4.2" transform="rotate(6 27.6 15.2)" />
            <ellipse cx="34.2" cy="20" rx="3.4" ry="4" transform="rotate(18 34.2 20)" />
          </g>
          <g fill="#FFFFFF" opacity="0.48">
            <ellipse cx="21.5" cy="27.2" rx="3.2" ry="1.6" />
            <circle cx="13.2" cy="18.6" r="1.1" />
            <circle cx="19.8" cy="13.8" r="1.2" />
            <circle cx="27" cy="13.8" r="1.2" />
            <circle cx="33.6" cy="18.6" r="1.1" />
          </g>
        </g>
      )}

      {stickerId === 'heart' && (
        <g>
          <path
            d="M24 36.2 C24 36.2 10 27.4 10 18.6 C10 13.6 13.8 10.5 18 10.5 C21 10.5 23 12.2 24 14.3 C25 12.2 27 10.5 30 10.5 C34.2 10.5 38 13.6 38 18.6 C38 27.4 24 36.2 24 36.2 Z"
            fill={`url(#st-pink-${uid})`}
            stroke="#872D4A"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 18.2 C14.5 15.2 16.8 13.4 19.3 13.8"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.68"
          />
          <circle cx="15.5" cy="22.4" r="1.2" fill="#FFFFFF" opacity="0.52" />
        </g>
      )}

      {stickerId === 'crown' && (
        <g>
          <path
            d="M10.5 33 L12 16.5 L19 23.2 L24 13 L29 23.2 L36 16.5 L37.5 33 Q24 35.5 10.5 33 Z"
            fill={`url(#st-gold-${uid})`}
            stroke="#7F5114"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12.5 30.2 Q24 32.2 35.5 30.2" fill="none" stroke="#FFF4BE" strokeWidth="1.8" opacity="0.8" />
          <circle cx="24" cy="25.5" r="2.8" fill={`url(#st-pink-${uid})`} stroke="#7D2D49" strokeWidth="0.9" />
          <circle cx="16.5" cy="26.8" r="2.1" fill={`url(#st-leaf-${uid})`} stroke="#2B633C" strokeWidth="0.8" />
          <circle cx="31.5" cy="26.8" r="2.1" fill={`url(#st-leaf-${uid})`} stroke="#2B633C" strokeWidth="0.8" />
          <circle cx="24" cy="12.8" r="1.8" fill="#FFF3B8" stroke="#8C5B16" strokeWidth="0.8" />
        </g>
      )}

      {stickerId === 'star' && (
        <g>
          <path
            d="M24 8.8 L28.4 18.1 L38.6 19.5 L31.2 26.7 L33 36.8 L24 32 L15 36.8 L16.8 26.7 L9.4 19.5 L19.6 18.1 Z"
            fill={`url(#st-gold-${uid})`}
            stroke="#8B5A14"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M24 12.2 L26.8 18.6 L21.2 21.8 L16.8 20.6 Z"
            fill="#FFF7C8"
            opacity="0.62"
          />
        </g>
      )}

      {stickerId === 'cat' && (
        <g>
          <path d="M13 21.5 L12.2 11.2 L20.4 16.2 Z" fill={`url(#st-cat-${uid})`} stroke="#7B4C25" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M14.3 18.8 L13.9 13.6 L18.2 16.5 Z" fill="#F4A8BC" />
          <path d="M35 21.5 L35.8 11.2 L27.6 16.2 Z" fill={`url(#st-cat-${uid})`} stroke="#7B4C25" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M33.7 18.8 L34.1 13.6 L29.8 16.5 Z" fill="#F4A8BC" />
          <ellipse cx="24" cy="26.2" rx="13" ry="11" fill={`url(#st-cat-${uid})`} stroke="#7B4C25" strokeWidth="1.4" />
          <ellipse cx="24" cy="29.4" rx="6.2" ry="4.4" fill="#FFF7EB" opacity="0.85" />
          <circle cx="19.3" cy="24.6" r="2.2" fill="#3B2314" />
          <circle cx="18.7" cy="23.9" r="0.7" fill="#FFFFFF" />
          <circle cx="28.7" cy="24.6" r="2.2" fill="#3B2314" />
          <circle cx="28.1" cy="23.9" r="0.7" fill="#FFFFFF" />
          <polygon points="24,28.8 22.3,27 25.7,27" fill="#E37C95" />
          <path d="M21.4 30.2 Q24 32.2 26.6 30.2" fill="none" stroke="#633A1D" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="15.8" cy="28" rx="2.2" ry="1.3" fill="#F294AA" opacity="0.65" />
          <ellipse cx="32.2" cy="28" rx="2.2" ry="1.3" fill="#F294AA" opacity="0.65" />
        </g>
      )}

      {stickerId === 'flower' && (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 24 24)`}>
              <ellipse
                cx="24"
                cy="14.8"
                rx="4.8"
                ry="7.2"
                fill={`url(#st-pink-${uid})`}
                stroke="#913D58"
                strokeWidth="1.1"
              />
              <ellipse cx="23.2" cy="13.2" rx="1.8" ry="3.2" fill="#FFE6EE" opacity="0.55" />
            </g>
          ))}
          <circle cx="24" cy="24" r="5.6" fill={`url(#st-gold-${uid})`} stroke="#8B5A14" strokeWidth="1.3" />
          <circle cx="22.4" cy="22.4" r="1.7" fill="#FFF8CF" opacity="0.75" />
        </g>
      )}

      {stickerId === 'rainbow' && (
        <g>
          <g fill="none" strokeLinecap="round">
            <path d="M10.5 31.5 A13.5 13.5 0 0 1 37.5 31.5" stroke="#EC6D8D" strokeWidth="3.8" />
            <path d="M14 31.5 A10 10 0 0 1 34 31.5" stroke="#F6BF49" strokeWidth="3.5" />
            <path d="M17.5 31.5 A6.5 6.5 0 0 1 30.5 31.5" stroke="#6CC492" strokeWidth="3.4" />
            <path d="M20.5 31.5 A3.5 3.5 0 0 1 27.5 31.5" stroke="#7AC2E8" strokeWidth="2.4" />
          </g>
          <g fill="#FFFFFF" stroke="#B7C8D4" strokeWidth="1.1">
            <circle cx="11.5" cy="32.2" r="3.8" />
            <circle cx="15" cy="33" r="3" />
            <circle cx="36.5" cy="32.2" r="3.8" />
            <circle cx="33" cy="33" r="3" />
          </g>
        </g>
      )}

      {stickerId === 'mushroom' && (
        <g>
          <path d="M19.2 25 L28.8 25 L30.8 36.2 Q24 38.4 17.2 36.2 Z" fill="#FBF0DC" stroke="#7A5236" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M21 26 L20.2 35" stroke="#DFC5A4" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.8 26.2 C9.8 12.6 38.2 12.6 38.2 26.2 Q24 28.5 9.8 26.2 Z" fill={`url(#st-red-${uid})`} stroke="#7B2219" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="17.8" cy="19.8" rx="2.7" ry="2.2" fill="#FFFDF8" />
          <ellipse cx="27.2" cy="17.8" rx="3.1" ry="2.5" fill="#FFFDF8" />
          <ellipse cx="32.4" cy="23.2" rx="1.9" ry="1.5" fill="#FFFDF8" />
        </g>
      )}

      {stickerId === 'moon_cat' && (
        <g>
          <path
            d="M27.2 10.6 A13.2 13.2 0 1 0 36.2 33 A10.2 10.2 0 1 1 27.2 10.6 Z"
            fill={`url(#st-gold-${uid})`}
            stroke="#7F5114"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <g transform="translate(26.5, 25) scale(0.56)">
            <path d="M-8 -4 L-9 -14 L-1 -9 Z" fill="#6D5885" stroke="#3F2D54" strokeWidth="2.1" />
            <path d="M8 -4 L9 -14 L1 -9 Z" fill="#6D5885" stroke="#3F2D54" strokeWidth="2.1" />
            <circle cx="0" cy="2" r="11" fill="#826C9C" stroke="#3F2D54" strokeWidth="2.1" />
            <circle cx="-4" cy="1" r="2" fill="#FFE88A" />
            <circle cx="4" cy="1" r="2" fill="#FFE88A" />
            <circle cx="-4.6" cy="0.4" r="0.7" fill="#FFFFFF" />
            <circle cx="3.4" cy="0.4" r="0.7" fill="#FFFFFF" />
          </g>
        </g>
      )}

      {stickerId === 'clover' && (
        <g>
          <path d="M24 25 Q24 34 19.6 38.2" fill="none" stroke="#327545" strokeWidth="2.2" strokeLinecap="round" />
          {[0, 90, 180, 270].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 24 23)`}>
              <ellipse
                cx="24"
                cy="16.2"
                rx="5.2"
                ry="7.1"
                fill={`url(#st-leaf-${uid})`}
                stroke="#29633B"
                strokeWidth="1.2"
              />
              <line x1="24" y1="21" x2="24" y2="12.5" stroke="#B7EBC3" strokeWidth="1" opacity="0.75" />
            </g>
          ))}
          <circle cx="24" cy="23" r="2.2" fill="#E8FAEC" />
        </g>
      )}

      {stickerId === 'butterfly' && (
        <g>
          <ellipse cx="15.8" cy="19.8" rx="7.6" ry="6.2" transform="rotate(-22 15.8 19.8)" fill="#7EC3EC" stroke="#366687" strokeWidth="1.3" />
          <ellipse cx="32.2" cy="19.8" rx="7.6" ry="6.2" transform="rotate(22 32.2 19.8)" fill="#7EC3EC" stroke="#366687" strokeWidth="1.3" />
          <ellipse cx="15" cy="18.6" rx="3.4" ry="2.2" transform="rotate(-22 15 18.6)" fill="#DFF3FF" opacity="0.72" />
          <ellipse cx="33" cy="18.6" rx="3.4" ry="2.2" transform="rotate(22 33 18.6)" fill="#DFF3FF" opacity="0.72" />
          <ellipse cx="18" cy="29.2" rx="5.6" ry="4.6" transform="rotate(15 18 29.2)" fill={`url(#st-pink-${uid})`} stroke="#843854" strokeWidth="1.3" />
          <ellipse cx="30" cy="29.2" rx="5.6" ry="4.6" transform="rotate(-15 30 29.2)" fill={`url(#st-pink-${uid})`} stroke="#843854" strokeWidth="1.3" />
          <rect x="22.4" y="14.8" width="3.2" height="17.4" rx="1.6" fill="#4D3326" />
          <path d="M23 15 Q19 9.8 16.8 11.8 M25 15 Q29 9.8 31.2 11.8" fill="none" stroke="#4D3326" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}

      {stickerId === 'pinecone' && (
        <g>
          <path
            d="M24 12 C32.2 14 34.4 25 30 34.2 C27 37.2 21 37.2 18 34.2 C13.6 25 15.8 14 24 12 Z"
            fill={`url(#st-cat-${uid})`}
            stroke="#5D351A"
            strokeWidth="1.4"
          />
          <path
            d="M17.5 21 Q24 24.4 30.5 21 M16.8 27 Q24 30.4 31.2 27 M19 32.2 Q24 35.2 29 32.2"
            fill="none"
            stroke="#643719"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M24 13.2 L17.6 8.8 L19 15.4 Z M24 13.2 L30.4 8.8 L29 15.4 Z" fill={`url(#st-pink-${uid})`} stroke="#7D2D46" strokeWidth="1.1" />
        </g>
      )}

      {/* Realistic vinyl die-cut glossy upper highlight crescent */}
      <path
        d="M10.5 19 A15.5 14 0 0 1 37.5 19 A17 9 0 0 0 10.5 19 Z"
        fill={`url(#st-gloss-${uid})`}
        pointerEvents="none"
      />
    </g>
  );
};

export const StickerIconSvg: React.FC<{
  stickerId: StickerId;
  className?: string;
}> = ({ stickerId, className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} drop-shadow-[0_2px_3px_rgba(90,62,50,0.24)]`}
      aria-hidden="true"
    >
      <StickerArtworkGroup stickerId={stickerId} uid={uid} />
    </svg>
  );
};

interface TakeawayCupSvgProps {
  drink: PreparedDrink;
  decoration?: TakeawayDecoration;
  className?: string;
  interactive?: boolean;
  onRemoveSticker?: (id: string) => void;
}

export const TakeawayCupSvg: React.FC<TakeawayCupSvgProps> = ({
  drink,
  decoration,
  className = 'w-44 h-56',
  interactive = false,
  onRemoveSticker,
}) => {
  const uid = useId().replace(/:/g, '');
  const isHot = drink.category === 'hot';
  const stickers: PlacedSticker[] =
    decoration?.stickers ?? drink.takeaway?.stickers ?? [];
  const wishText = decoration?.wishText ?? drink.takeaway?.wishText ?? '';

  // Determine cold drink fill gradient / color for clear domed takeaway cup
  let coldFill = '#B6E8CF';
  let isSunrise = false;
  let hasWhippedCream = false;
  if (drink.category === 'milkshake') {
    const hasSyrup = (drink.blenderIngredients.strawberrySyrup ?? 0) > 0;
    coldFill = hasSyrup ? '#F49BB8' : '#FCEBC6';
    hasWhippedCream = drink.whippedCream;
  } else if (drink.category === 'cocktail') {
    const hasOrange = (drink.ingredients.orangeJuice ?? 0) > 0;
    const hasSyrup = (drink.ingredients.strawberrySyrup ?? 0) > 0;
    const hasLemon = (drink.ingredients.lemon ?? 0) > 0;
    isSunrise = hasOrange && hasSyrup;
    if (hasOrange && !hasSyrup) coldFill = '#F6A83B';
    else if (hasSyrup && !hasOrange) coldFill = '#E76284';
    else if (hasLemon && !hasOrange && !hasSyrup) coldFill = '#D3F0C7';
    else coldFill = '#BEEAD5';
  }

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 180 230"
        className="h-full w-full drop-shadow-[0_8px_14px_rgba(74,44,24,0.24)]"
        aria-label="Стаканчик із собою"
      >
        <defs>
          <clipPath id={`ta-cup-clip-${uid}`}>
            <path d="M40 66 L140 66 L127 204 Q126 212 114 212 L66 212 Q54 212 53 204 Z" />
          </clipPath>
          {/* Realistic 3D cylindrical warm paper cup shading */}
          <linearGradient id={`ta-paper-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EAD8BE" />
            <stop offset="22%" stopColor="#FFFBF2" />
            <stop offset="68%" stopColor="#FAF0DE" />
            <stop offset="100%" stopColor="#DCC4A2" />
          </linearGradient>
          {/* Realistic corrugated kraft sleeve 3D wrap */}
          <linearGradient id={`ta-kraft-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8834F" />
            <stop offset="24%" stopColor="#E6B985" />
            <stop offset="72%" stopColor="#D7A169" />
            <stop offset="100%" stopColor="#A6713E" />
          </linearGradient>
          {/* Realistic matte ceramic/bio-plastic lid shading */}
          <linearGradient id={`ta-lid-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6D8C6" />
            <stop offset="26%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F8EFE2" />
            <stop offset="100%" stopColor="#D9C8B4" />
          </linearGradient>
          {/* Realistic sunset gradient for iced sunrise */}
          <linearGradient id={`ta-sunrise-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCC149" />
            <stop offset="50%" stopColor="#F48A45" />
            <stop offset="100%" stopColor="#CE3A5A" />
          </linearGradient>
          {/* Realistic curved glass cylinder reflection */}
          <linearGradient id={`ta-glass-shine-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
            <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#7A5A46" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Soft realistic contact shadow beneath cup */}
        <ellipse cx="90" cy="215" rx="44" ry="8" fill="#5A361C" opacity="0.24" />

        {isHot ? (
          <g>
            {/* Realistic 3D Shaded Paper Coffee Cup Body */}
            <path
              d="M40 66 L140 66 L127 204 Q126 212 114 212 L66 212 Q54 212 53 204 Z"
              fill={`url(#ta-paper-${uid})`}
              stroke="#6B472E"
              strokeWidth="2.6"
            />
            <g clipPath={`url(#ta-cup-clip-${uid})`}>
              {/* Soft blush lower dip & realistic underside shadow */}
              <ellipse cx="90" cy="202" rx="58" ry="26" fill="#F2C8D5" opacity="0.38" />
              <rect x="38" y="66" width="104" height="8" fill="#6A4428" opacity="0.14" />
            </g>

            {/* Realistic Corrugated Kraft Protective Sleeve (Манжет) */}
            <path
              d="M43 114 L137 114 L131 169 L49 169 Z"
              fill={`url(#ta-kraft-${uid})`}
              stroke="#6C4323"
              strokeWidth="2.4"
            />
            {/* Subtle vertical corrugated flutes & stitched kraft seams */}
            <g stroke="#9F6A3A" strokeWidth="1" opacity="0.32">
              <line x1="56" y1="115" x2="60" y2="168" />
              <line x1="72" y1="115" x2="74" y2="168" />
              <line x1="90" y1="115" x2="90" y2="168" />
              <line x1="108" y1="115" x2="106" y2="168" />
              <line x1="124" y1="115" x2="120" y2="168" />
            </g>
            <line x1="46" y1="121" x2="134" y2="121" stroke="#F4D7B3" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
            <line x1="51" y1="162" x2="129" y2="162" stroke="#8C592C" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.65" />

            {/* Cozy 3D Sipping Lid */}
            <rect x="33" y="54" width="114" height="14" rx="7" fill={`url(#ta-lid-${uid})`} stroke="#6B472E" strokeWidth="2.5" />
            <path
              d="M44 54 L52 38 L128 38 L136 54 Z"
              fill={`url(#ta-lid-${uid})`}
              stroke="#6B472E"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="55" y1="42" x2="125" y2="42" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
            {/* Glossy pastel pink stopper plug */}
            <rect x="102" y="30" width="16" height="9" rx="3.5" fill="#EF8CA6" stroke="#7B364C" strokeWidth="1.9" />
            <line x1="105" y1="33" x2="114" y2="33" stroke="#FFE3EC" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Candy-striped eco straw sticking out of dome lid */}
            <g transform="rotate(10 92 48)">
              <rect x="86" y="4" width="10" height="125" rx="5" fill="#FFFDF9" stroke="#B65B74" strokeWidth="1.7" />
              <g fill="#EA7B98">
                <rect x="86.6" y="14" width="8.8" height="8" />
                <rect x="86.6" y="30" width="8.8" height="8" />
                <rect x="86.6" y="46" width="8.8" height="8" />
              </g>
              <line x1="88.5" y1="6" x2="88.5" y2="62" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.7" />
            </g>

            {/* Clear Iced Take-away Cup Body */}
            <path
              d="M40 66 L140 66 L127 204 Q126 212 114 212 L66 212 Q54 212 53 204 Z"
              fill="#FFFFFF"
              fillOpacity="0.58"
              stroke="#6B472E"
              strokeWidth="2.5"
            />
            <g clipPath={`url(#ta-cup-clip-${uid})`}>
              <rect
                x="34"
                y="74"
                width="112"
                height="142"
                fill={isSunrise ? `url(#ta-sunrise-${uid})` : coldFill}
              />
              {/* Liquid top meniscus */}
              <ellipse cx="90" cy="76" rx="48" ry="6" fill="#FFFFFF" opacity="0.34" />
              {/* Realistic crystal ice cubes with bevel sheen */}
              {drink.category === 'cocktail' && (drink.ingredients.ice ?? 0) > 0 && (
                <g>
                  <g transform="rotate(-11 64 96)">
                    <rect x="53" y="85" width="21" height="21" rx="4.5" fill="#FFFFFF" fillOpacity="0.62" stroke="#96CFE2" strokeWidth="1.4" />
                    <path d="M56 89 L69 89 L56 101 Z" fill="#FFFFFF" opacity="0.55" />
                  </g>
                  <g transform="rotate(14 103 99)">
                    <rect x="92" y="88" width="21" height="21" rx="4.5" fill="#FFFFFF" fillOpacity="0.58" stroke="#96CFE2" strokeWidth="1.4" />
                    <path d="M95 92 L108 92 L95 104 Z" fill="#FFFFFF" opacity="0.5" />
                  </g>
                </g>
              )}
              {drink.category === 'cocktail' && (drink.ingredients.mint ?? 0) > 0 && (
                <g fill="#4EB074" stroke="#286942" strokeWidth="1.2">
                  <ellipse cx="66" cy="186" rx="11.5" ry="6" transform="rotate(-24 66 186)" />
                  <ellipse cx="108" cy="182" rx="11.5" ry="6" transform="rotate(20 108 182)" />
                </g>
              )}
              {/* Cylindrical glass reflection overlay */}
              <rect x="38" y="66" width="104" height="148" fill={`url(#ta-glass-shine-${uid})`} />
            </g>

            {/* Whipped cream inside dome lid for milkshake */}
            {hasWhippedCream && (
              <g>
                <ellipse cx="90" cy="64" rx="34" ry="12" fill="#FFFDFB" stroke="#D9C1B3" strokeWidth="1.5" />
                <ellipse cx="90" cy="54" rx="22" ry="10" fill="#FFFDFB" stroke="#D9C1B3" strokeWidth="1.4" />
                <circle cx="90" cy="43" r="5.2" fill="#E34B6D" stroke="#8C233B" strokeWidth="1.1" />
                <circle cx="88.3" cy="41.2" r="1.6" fill="#FFD1DC" />
              </g>
            )}

            {/* Clear Translucent Dome Lid with glossy arc reflection */}
            <path
              d="M42 66 A48 40 0 0 1 138 66 Z"
              fill="#FFFFFF"
              fillOpacity="0.42"
              stroke="#6B472E"
              strokeWidth="2.4"
            />
            <path
              d="M54 57 A36 28 0 0 1 88 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.72"
            />
            <rect x="34" y="60" width="112" height="10" rx="5" fill={`url(#ta-lid-${uid})`} stroke="#6B472E" strokeWidth="2.3" />

            {/* Subtle icy condensation droplets */}
            <g fill="#FFFFFF" opacity="0.62">
              <circle cx="122" cy="88" r="2.1" />
              <circle cx="126" cy="98" r="1.5" />
              <circle cx="56" cy="188" r="1.9" />
              <circle cx="117" cy="192" r="1.7" />
            </g>

            {/* Kraft Sleeve Band for Wish & Stickers */}
            <path
              d="M44 120 L136 120 L131 169 L49 169 Z"
              fill={`url(#ta-kraft-${uid})`}
              fillOpacity="0.96"
              stroke="#6C4323"
              strokeWidth="2.3"
            />
          </g>
        )}

        {/* Handwritten Wish Text on the Kraft Sleeve */}
        {wishText && (
          <text
            x="90"
            y="149"
            textAnchor="middle"
            fill="#472917"
            fontSize="16"
            fontWeight="700"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            {wishText}
          </text>
        )}

        {/* Realistic specular cup sheen */}
        <path
          d="M52 78 L59 198"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.52"
        />
        <path
          d="M62 82 L66 110"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.38"
        />

        {/* Placed Realistic Vinyl Stickers rendered NATIVELY inside SVG space (100% visible & exact at every scale!) */}
        {stickers.map((st, idx) => {
          const svgX = (st.x / 100) * 180;
          const svgY = (st.y / 100) * 230;
          const stickerScale = interactive ? 0.86 : 0.78;
          return (
            <g
              key={st.id}
              data-placed-sticker={st.stickerId}
              transform={`translate(${svgX.toFixed(1)}, ${svgY.toFixed(1)}) rotate(${st.rotation}) scale(${stickerScale}) translate(-24, -24)`}
              onClick={
                interactive && onRemoveSticker
                  ? (e) => {
                      e.stopPropagation();
                      onRemoveSticker(st.id);
                    }
                  : undefined
              }
              className={interactive ? 'cursor-pointer' : undefined}
            >
              {interactive && <title>Натисни, щоб прибрати стікер</title>}
              <StickerArtworkGroup
                stickerId={st.stickerId}
                uid={`${uid}-pl-${idx}`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
