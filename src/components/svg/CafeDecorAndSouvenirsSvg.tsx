import React, { useId } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import type { CafeDecorId, RegularGuestId } from '../../types/game';
import { RasterSprite } from '../common/AssetIllustration';

const INK = '#634333';

/** Shop Decor 1: Hand-Painted Cream Ceramic Pitcher-Vase with Fresh Daisies on Counter */
export const DaisyVaseSvg: React.FC<{ className?: string }> = ({
  className = 'h-12 w-10',
}) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.decor.daisy_vase;
  if (rasterSrc) {
    return (
      <RasterSprite
        src={rasterSrc}
        className={`${className} drop-shadow-[0_3px_4px_rgba(74,43,20,0.28)]`}
      />
    );
  }
  return (
    <svg viewBox="0 0 48 62" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`dv-vase-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#CBE5D3" />
          <stop offset="50%" stopColor="#9AC5A8" />
          <stop offset="100%" stopColor="#729E81" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="56" rx="13" ry="3.4" fill="#4A2B14" opacity="0.32" />
      <path d="M24 35 Q23 22 25 13 M22 35 Q16 25 14 19" fill="none" stroke="#4D8A5A" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="16" cy="27" rx="5.5" ry="2.8" transform="rotate(-28 16 27)" fill="#6FA97B" stroke="#3D6B48" strokeWidth="1" />
      <ellipse cx="30" cy="24" rx="5" ry="2.6" transform="rotate(24 30 24)" fill="#7EB88A" stroke="#3D6B48" strokeWidth="1" />
      {/* Main chamomile daisy */}
      <g transform="translate(26, 12)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle
            key={deg}
            cx="0"
            cy="-5.4"
            r="3.1"
            transform={`rotate(${deg})`}
            fill="#FFFDF8"
            stroke="#8C6B54"
            strokeWidth="0.7"
          />
        ))}
        <circle cx="0" cy="0" r="3.5" fill="#F2C050" stroke="#A87924" strokeWidth="0.9" />
      </g>
      {/* Tiny second side daisy */}
      <g transform="translate(13, 18) scale(0.72)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle
            key={deg}
            cx="0"
            cy="-5.2"
            r="3"
            transform={`rotate(${deg})`}
            fill="#FFFDF8"
            stroke="#8C6B54"
            strokeWidth="0.8"
          />
        ))}
        <circle cx="0" cy="0" r="3.4" fill="#F2C050" stroke="#A87924" strokeWidth="0.9" />
      </g>
      {/* Glazed sage ceramic vase */}
      <path
        d="M18 33 L30 33 L28 38 C34 41 35 51 29 55 L19 55 C13 51 14 41 20 38 Z"
        fill={`url(#dv-vase-${uid})`}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <ellipse cx="20.5" cy="45.5" rx="2.1" ry="4.4" fill="#FFFFFF" opacity="0.52" />
    </svg>
  );
};

/** Shop Decor 2: Twinkling Golden Watercolor Stars along top café garland */
export const TwinkleStarsGarlandSvg: React.FC<{ className?: string }> = ({
  className = 'pointer-events-none absolute inset-x-0 top-0 z-[12] w-full h-14 sm:h-16',
}) => (
  <svg
    viewBox="0 0 900 72"
    preserveAspectRatio="none"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle delicate gold twine swag */}
    <path
      d="M0 8 Q225 46 450 18 Q675 46 900 8"
      fill="none"
      stroke="#C99646"
      strokeWidth="2.2"
      strokeDasharray="4 3"
      opacity="0.72"
    />
    {[
      { x: 110, y: 24, s: 1.0, delay: '0s' },
      { x: 225, y: 36, s: 1.2, delay: '0.5s' },
      { x: 345, y: 26, s: 0.95, delay: '1.1s' },
      { x: 450, y: 24, s: 1.15, delay: '0.3s' },
      { x: 560, y: 28, s: 0.95, delay: '1.4s' },
      { x: 675, y: 36, s: 1.2, delay: '0.7s' },
      { x: 790, y: 24, s: 1.0, delay: '1.2s' },
    ].map((st, idx) => (
      <g
        key={idx}
        transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
        className="animate-twinkle"
        style={{ animationDelay: st.delay, transformOrigin: `${st.x}px ${st.y}px` }}
      >
        <circle cx="0" cy="0" r="15" fill="#FFE796" opacity="0.34" />
        <path
          d="M0 -11 L3.2 -3.4 L11 -2.4 L5.2 3.1 L6.6 11 L0 7.2 L-6.6 11 L-5.2 3.1 L-11 -2.4 L-3.2 -3.4 Z"
          fill="#FCE07A"
          stroke="#9E6E24"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
    ))}
  </svg>
);

/** Shop Decor 3: Hand-Carved Honey-Oak Cat Wall Clock with brushed-brass swinging tail pendulum */
export const CatWallClockSvg: React.FC<{ className?: string }> = ({
  className = 'h-16 w-12',
}) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.decor.cat_clock;
  if (rasterSrc) {
    return (
      <RasterSprite
        src={rasterSrc}
        className={`${className} drop-shadow-[0_3px_5px_rgba(74,43,20,0.28)]`}
      />
    );
  }
  return (
    <svg viewBox="0 0 64 88" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`cc-wood-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EBB880" />
          <stop offset="55%" stopColor="#CE9156" />
          <stop offset="100%" stopColor="#A66B37" />
        </linearGradient>
        <radialGradient id={`cc-face-${uid}`} cx="40%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#FBF3E4" />
          <stop offset="100%" stopColor="#E6D2B5" />
        </radialGradient>
      </defs>
      {/* Gently swinging cat-tail pendulum */}
      <g className="animate-clock-pendulum" style={{ transformOrigin: '32px 54px' }}>
        <path
          d="M32 54 Q30 70 36 80"
          fill="none"
          stroke="#9B6235"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <circle cx="36" cy="81" r="4.5" fill="#F2CA69" stroke={INK} strokeWidth="1.4" />
      </g>
      {/* Carved cat ears */}
      <path d="M14 22 L12 7 L26 15 Z" fill={`url(#cc-wood-${uid})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M50 22 L52 7 L38 15 Z" fill={`url(#cc-wood-${uid})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 19 L15 11 L23 16 Z" fill="#F2BEC9" />
      <path d="M48 19 L49 11 L41 16 Z" fill="#F2BEC9" />
      {/* Carved oak clock body */}
      <circle cx="32" cy="36" r="22" fill={`url(#cc-wood-${uid})`} stroke={INK} strokeWidth="2" />
      {/* Warm glazed porcelain dial */}
      <circle cx="32" cy="36" r="16.5" fill={`url(#cc-face-${uid})`} stroke="#9B693D" strokeWidth="1.5" />
      {/* Hour dots */}
      <circle cx="32" cy="23" r="1.4" fill={INK} />
      <circle cx="45" cy="36" r="1.4" fill={INK} />
      <circle cx="32" cy="49" r="1.4" fill={INK} />
      <circle cx="19" cy="36" r="1.4" fill={INK} />
      {/* Hands */}
      <line x1="32" y1="36" x2="32" y2="27" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="32" y1="36" x2="39" y2="39" stroke="#C45B73" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="32" cy="36" r="2.2" fill="#E5B74C" stroke={INK} strokeWidth="0.9" />
    </svg>
  );
};

/** Shop Decor 4: Carved Walnut & Brass Music Box with floating musical notes when playing */
export const MusicBoxCounterSvg: React.FC<{
  isPlaying?: boolean;
  className?: string;
}> = ({ isPlaying = false, className = 'h-10 w-12' }) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.decor.music_box;
  if (rasterSrc) {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
        {isPlaying && (
          <>
            <span className="animate-zzz-1 pointer-events-none absolute -top-2.5 left-1 text-xs font-bold text-[#E97E9E]">
              ♪
            </span>
            <span className="animate-zzz-2 pointer-events-none absolute -top-3 right-1 text-xs font-bold text-[#E97E9E]">
              ♫
            </span>
          </>
        )}
        <RasterSprite
          src={rasterSrc}
          className="h-full w-full drop-shadow-[0_3px_4px_rgba(74,43,20,0.3)]"
        />
      </div>
    );
  }
  return (
    <svg viewBox="0 0 64 54" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`mb-wood-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D2935E" />
          <stop offset="55%" stopColor="#AE6D3D" />
          <stop offset="100%" stopColor="#854E27" />
        </linearGradient>
      </defs>
      {/* Soft shadow */}
      <ellipse cx="30" cy="48" rx="22" ry="4" fill="#4A2B14" opacity="0.28" />
      {/* Floating notes when playing */}
      {isPlaying && (
        <g fill="#E97E9E" fontWeight="700" fontSize="13">
          <text x="16" y="13" className="animate-zzz-1">♪</text>
          <text x="36" y="11" className="animate-zzz-2">♫</text>
        </g>
      )}
      {/* Open lid tilted back */}
      <path d="M12 24 L18 12 L46 12 L44 24 Z" fill="#C98A55" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Tiny golden spinning star inside box */}
      <circle cx="29" cy="21" r="4" fill="#F8D264" stroke={INK} strokeWidth="1.2" />
      {/* Carved walnut wooden box body */}
      <rect x="10" y="24" width="38" height="22" rx="5" fill={`url(#mb-wood-${uid})`} stroke={INK} strokeWidth="1.9" />
      <rect x="15" y="29" width="28" height="12" rx="3" fill="#EBD0AA" stroke="#7E4F2C" strokeWidth="1.2" />
      <circle cx="29" cy="35" r="2.4" fill="#E37C98" />
      {/* Brushed brass winding crank on right */}
      <path d="M48 35 L56 35 L56 28" fill="none" stroke="#E5B74C" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="56" cy="27" r="3" fill="#F8DB7E" stroke={INK} strokeWidth="1.3" />
    </svg>
  );
};

/** Shop Decor 5 (Wave 3): Warm Glowing Frosted-Glass Mushroom Table Lamp on Counter */
export const CozyMushroomLampSvg: React.FC<{ className?: string }> = ({
  className = 'h-12 w-10',
}) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.decor.cozy_lamp;
  if (rasterSrc) {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
        <span
          className="animate-lamp-pulse pointer-events-none absolute -inset-2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,230,148,0.62) 0%, rgba(255,184,92,0.22) 55%, rgba(255,184,92,0) 75%)',
          }}
        />
        <RasterSprite
          src={rasterSrc}
          className="relative z-10 h-full w-full drop-shadow-[0_3px_5px_rgba(74,43,20,0.3)]"
        />
      </div>
    );
  }
  return (
    <svg viewBox="0 0 56 66" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`ml-halo-${uid}`} cx="50%" cy="40%" r="54%">
          <stop offset="0%" stopColor="#FFE89C" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#FFB85C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFB85C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`ml-cap-${uid}`} cx="42%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFF7DC" />
          <stop offset="48%" stopColor="#F9BF78" />
          <stop offset="100%" stopColor="#D67C42" />
        </radialGradient>
        <linearGradient id={`ml-stem-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF7E6" />
          <stop offset="60%" stopColor="#F2DFC2" />
          <stop offset="100%" stopColor="#D5B890" />
        </linearGradient>
      </defs>
      {/* Soft warm amber glow halo */}
      <circle cx="28" cy="28" r="27" fill={`url(#ml-halo-${uid})`} className="animate-lamp-pulse" />
      <ellipse cx="28" cy="60" rx="14" ry="3.6" fill="#4A2B14" opacity="0.3" />
      {/* Sculpted cream ceramic lamp base/stem */}
      <path
        d="M21 34 L35 34 L37 55 Q37 60 28 60 Q19 60 19 55 Z"
        fill={`url(#ml-stem-${uid})`}
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Warm under-cap inner light glow */}
      <ellipse cx="28" cy="34" rx="19" ry="5" fill="#FFE6A3" stroke="#9B6334" strokeWidth="1.3" />
      {/* Ribbed frosted amber-peach mushroom glass shade */}
      <path
        d="M7 34 C7 15 17 8 28 8 C39 8 49 15 49 34 Q28 40 7 34 Z"
        fill={`url(#ml-cap-${uid})`}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M16 18 Q22 12 30 13" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.72" />
      {/* Tiny brushed brass pull-chain */}
      <line x1="35" y1="36" x2="36" y2="45" stroke="#C9963A" strokeWidth="1.3" />
      <circle cx="36" cy="46.5" r="2.1" fill="#F6CE66" stroke={INK} strokeWidth="0.9" />
    </svg>
  );
};

/** Shop Decor 6 (Wave 3): Hanging Woven Macramé Basket with Trailing Leaves & Ripe Strawberries */
export const HangingStrawberryBasketSvg: React.FC<{ className?: string }> = ({
  className = 'h-20 w-16',
}) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = CAFE_ASSETS.decor.hanging_fern;
  if (rasterSrc) {
    return (
      <RasterSprite
        src={rasterSrc}
        className={`${className} drop-shadow-[0_4px_6px_rgba(74,43,20,0.28)]`}
      />
    );
  }
  return (
    <svg viewBox="0 0 74 96" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`hb-pot-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#F1C994" />
          <stop offset="55%" stopColor="#D79F62" />
          <stop offset="100%" stopColor="#B3793E" />
        </linearGradient>
      </defs>
      {/* Hanging macramé cords */}
      <g stroke="#B88E62" strokeWidth="1.7" fill="none" strokeLinecap="round">
        <line x1="37" y1="2" x2="20" y2="38" />
        <line x1="37" y1="2" x2="54" y2="38" />
        <line x1="37" y1="2" x2="37" y2="38" />
      </g>
      <circle cx="37" cy="4" r="3" fill="#D9A758" stroke={INK} strokeWidth="1.2" />
      {/* Lush foliage dome */}
      <ellipse cx="37" cy="36" rx="22" ry="11" fill="#599E67" stroke="#2D6239" strokeWidth="1.5" />
      <ellipse cx="26" cy="33" rx="10" ry="6" transform="rotate(-18 26 33)" fill="#74BC80" stroke="#2D6239" strokeWidth="1.2" />
      <ellipse cx="48" cy="33" rx="10" ry="6" transform="rotate(18 48 33)" fill="#74BC80" stroke="#2D6239" strokeWidth="1.2" />
      {/* Woven wicker planter basket */}
      <path
        d="M17 38 L57 38 L51 59 Q37 64 23 59 Z"
        fill={`url(#hb-pot-${uid})`}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M20 45 Q37 49 54 45 M22 52 Q37 56 52 52" fill="none" stroke="#9B6633" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* Trailing vines with glossy red strawberries & tiny white blossoms */}
      <path d="M22 44 Q14 60 19 76 M52 44 Q60 62 54 78 M37 50 Q35 68 40 84" fill="none" stroke="#4D8E5A" strokeWidth="2.1" strokeLinecap="round" />
      <ellipse cx="16" cy="59" rx="5.5" ry="3" transform="rotate(-24 16 59)" fill="#69B376" stroke="#2D6239" strokeWidth="1" />
      <ellipse cx="57" cy="60" rx="5.5" ry="3" transform="rotate(24 57 60)" fill="#69B376" stroke="#2D6239" strokeWidth="1" />
      {/* Ripe strawberries */}
      {[
        { x: 19, y: 74 },
        { x: 54, y: 76 },
        { x: 40, y: 82 },
        { x: 30, y: 39 },
      ].map((st, idx) => (
        <g key={idx} transform={`translate(${st.x}, ${st.y})`}>
          <path d="M-4 -2 Q0 -5 4 -2 Q3 6 0 7 Q-3 6 -4 -2 Z" fill="#E64B6C" stroke="#8C2038" strokeWidth="1.1" />
          <circle cx="-1" cy="1" r="0.7" fill="#FFE6B8" />
          <circle cx="1.4" cy="2.6" r="0.6" fill="#FFE6B8" />
          <path d="M-3.5 -2.5 L0 -4.5 L3.5 -2.5" fill="#4BA86A" stroke="#286B3E" strokeWidth="0.9" />
        </g>
      ))}
      {/* Tiny white strawberry blossoms */}
      <circle cx="46" cy="40" r="3" fill="#FFFDF8" stroke="#8A6E56" strokeWidth="0.8" />
      <circle cx="46" cy="40" r="1.2" fill="#F5C44B" />
    </svg>
  );
};

/** Shop Decor card preview dispatcher */
export const DecorPreviewSvg: React.FC<{
  decorId: CafeDecorId;
  className?: string;
}> = ({ decorId, className = 'h-12 w-12' }) => {
  const rasterSrc = CAFE_ASSETS.decor[decorId];
  if (rasterSrc) {
    return <RasterSprite src={rasterSrc} className={className} />;
  }
  switch (decorId) {
    case 'daisy_vase':
      return <DaisyVaseSvg className={className} />;
    case 'twinkle_stars':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M6 22 Q32 38 58 22" fill="none" stroke="#C99646" strokeWidth="2.4" strokeDasharray="3 3" />
          <path
            d="M32 14 L35.5 23 L45 24 L37.8 30 L39.8 39 L32 34.4 L24.2 39 L26.2 30 L19 24 L28.5 23 Z"
            fill="#FCE07A"
            stroke="#9E6E24"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="26" r="4" fill="#FCE07A" stroke="#9E6E24" strokeWidth="1.6" />
          <circle cx="49" cy="26" r="4" fill="#FCE07A" stroke="#9E6E24" strokeWidth="1.6" />
        </svg>
      );
    case 'cat_clock':
      return <CatWallClockSvg className={className} />;
    case 'music_box':
      return <MusicBoxCounterSvg isPlaying={true} className={className} />;
    case 'cozy_lamp':
      return <CozyMushroomLampSvg className={className} />;
    case 'hanging_fern':
      return <HangingStrawberryBasketSvg className={className} />;
  }
};

/** Best-Friend & Traveler Cat Cozy Shelf/Counter Souvenirs (watercolor mini-SVGs) */
export type SouvenirKey = RegularGuestId | 'pinecone';

export const SouvenirSvg: React.FC<{
  souvenirId: SouvenirKey;
  className?: string;
}> = ({ souvenirId, className = 'h-8 w-8' }) => {
  switch (souvenirId) {
    case 'puh':
      // 🧶 Pink Yarn Ball
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <ellipse cx="22" cy="38" rx="12" ry="3" fill="#4A2B14" opacity="0.22" />
          <path d="M32 34 Q40 36 41 30" fill="none" stroke="#E57B98" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="21" cy="23" r="13.5" fill="#F6AFC3" stroke={INK} strokeWidth="2.1" />
          <path d="M11 17 Q22 23 31 15 M9 25 Q22 29 34 22 M14 33 Q24 27 32 31" fill="none" stroke="#D16886" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'persyk':
      // 🍂 Framed Golden Autumn Leaf
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <rect x="7" y="6" width="30" height="33" rx="4" fill="#C98D56" stroke={INK} strokeWidth="2.2" />
          <rect x="11" y="10" width="22" height="25" rx="2" fill="#FFF9EE" stroke="#9B6739" strokeWidth="1.3" />
          <path
            d="M22 14 L25 19 L30 18 L27 23 L30 26 L23 26 L22 31 L21 26 L14 26 L17 23 L14 18 L19 19 Z"
            fill="#E99A44"
            stroke="#9B5518"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'luna':
      // 🔮 Lavender Crystal Star Charm
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <line x1="22" y1="2" x2="22" y2="11" stroke="#C89B4C" strokeWidth="2" />
          <circle cx="22" cy="24" r="12" fill="#DEC7F4" fillOpacity="0.65" stroke="#855EAB" strokeWidth="1.8" />
          <path
            d="M22 14 L24.6 20.4 L31.5 21.2 L26.2 25.8 L27.8 32.5 L22 29 L16.2 32.5 L17.8 25.8 L12.5 21.2 L19.4 20.4 Z"
            fill="#FCE283"
            stroke="#9C6E22"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'marsel':
      // ☕ Vintage Porcelain Teacup
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <ellipse cx="21" cy="35" rx="15" ry="4" fill="#FFFDF8" stroke="#9E8272" strokeWidth="1.8" />
          <path d="M31 19 C38 19 38 29 30 29" fill="none" stroke="#C9A258" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M10 17 L32 17 L29 31 Q28 34 21 34 Q14 34 13 31 Z" fill="#FFFDF8" stroke={INK} strokeWidth="2" />
          <path d="M12 22 Q21 25 30 22" fill="none" stroke="#89B99B" strokeWidth="2" />
          <circle cx="21" cy="26" r="2.2" fill="#E991A8" />
        </svg>
      );
    case 'sofiya':
      // 📚 Stack of Mini Storybooks
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <rect x="7" y="29" width="30" height="8" rx="2" fill="#8BB99B" stroke={INK} strokeWidth="1.9" />
          <rect x="9" y="21" width="27" height="8" rx="2" fill="#E79EB2" stroke={INK} strokeWidth="1.9" />
          <rect x="11" y="13" width="25" height="8" rx="2" fill="#F0C674" stroke={INK} strokeWidth="1.9" />
          <line x1="12" y1="33" x2="32" y2="33" stroke="#FFFDF8" strokeWidth="1.6" />
          <line x1="14" y1="25" x2="31" y2="25" stroke="#FFFDF8" strokeWidth="1.6" />
        </svg>
      );
    case 'miya':
      // 🥕 Ceramic Carrot Jar
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <path d="M22 14 L17 6 M22 14 L22 5 M22 14 L27 6" stroke="#539D64" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M14 16 Q22 12 30 16 L26 36 Q22 39 18 36 Z"
            fill="#F49A48"
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="17" y1="22" x2="24" y2="22" stroke="#D16F22" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="19" y1="28" x2="26" y2="28" stroke="#D16F22" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'raccoon':
      // 🌰 Raccoon's Golden Acorn Pin
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <path d="M22 6 Q25 10 22 13" fill="none" stroke="#6E4420" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11 19 C11 11 33 11 33 19 Z" fill="#8C592D" stroke={INK} strokeWidth="2" />
          <path d="M13 19 C13 31 18 37 22 38 C26 37 31 31 31 19 Z" fill="#E6AE5B" stroke={INK} strokeWidth="2" />
          <ellipse cx="18" cy="24" rx="2.2" ry="4" fill="#FFF3CF" opacity="0.65" />
        </svg>
      );
    case 'red_panda':
      // 🍁 Red Panda's Golden Maple Leaf
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <path
            d="M22 6 L26 16 L36 14 L30 23 L37 28 L25 30 L22 38 L19 30 L7 28 L14 23 L8 14 L18 16 Z"
            fill="#E87F43"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="22" y1="14" x2="22" y2="33" stroke="#FFF1C9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cockatoo':
      // 🪶 Cockatoo's Sunny Crest Feather
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <path
            d="M12 36 Q18 12 34 8 Q32 26 14 36 Z"
            fill="#FDE073"
            stroke="#9C711E"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M10 38 Q20 22 31 11" fill="none" stroke="#B68022" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'pinecone':
      // 🌰 Traveler Cat's Lucky Pinecone with Tiny Red Bow
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <ellipse cx="22" cy="39" rx="11" ry="3" fill="#4A2B14" opacity="0.28" />
          <path
            d="M22 10 C31 12 34 24 29 34 C26 38 18 38 15 34 C10 24 13 12 22 10 Z"
            fill="#A66D42"
            stroke={INK}
            strokeWidth="2.1"
          />
          {/* Pinecone scale chevrons */}
          <path
            d="M16 19 Q22 23 28 19 M14 25 Q22 29 30 25 M16 31 Q22 34 28 31"
            fill="none"
            stroke="#6C3E1E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Little festive red bow on top */}
          <path d="M22 11 L15 7 L17 13 Z M22 11 L29 7 L27 13 Z" fill="#E36379" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="22" cy="11" r="2.2" fill="#C9455C" />
        </svg>
      );
  }
};

/** Chapter 2 Detective Souvenir: Open Golden Recipe Book + Brass Magnifier on the Counter */
export const GoldenRecipeBookCounterSvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-10',
}) => (
  <svg
    viewBox="0 0 68 54"
    className={className}
    aria-label="Золота книга рецептів і лупа детектива"
  >
    <defs>
      <linearGradient id="grb-cover" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8D87C" />
        <stop offset="55%" stopColor="#DFA442" />
        <stop offset="100%" stopColor="#B87A24" />
      </linearGradient>
      <linearGradient id="grb-lens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.92" />
        <stop offset="65%" stopColor="#D6EEF7" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#9BCBE0" stopOpacity="0.55" />
      </linearGradient>
    </defs>
    {/* Warm contact shadow on honey oak counter */}
    <ellipse cx="34" cy="48" rx="28" ry="4.5" fill="#4A2B14" opacity="0.28" />
    {/* Open golden leather cover */}
    <path
      d="M6 39 Q20 35 34 40 Q48 35 62 39 L59 45 Q46 42 34 45 Q22 42 9 45 Z"
      fill="url(#grb-cover)"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Left & right open cream parchment pages */}
    <path
      d="M10 38 L14 21 Q24 19 34 24 L34 41 Q23 36 10 38 Z"
      fill="#FFF9EC"
      stroke={INK}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M58 38 L54 21 Q44 19 34 24 L34 41 Q45 36 58 38 Z"
      fill="#FAF0D8"
      stroke={INK}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Tiny handwritten lines & golden star emblem on pages */}
    <path
      d="M17 27 L29 28 M16 31 L28 32 M39 28 L50 27 M40 32 L51 31"
      stroke="#A87E52"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M34 9 L35.8 13.3 L40.5 13.7 L36.9 16.7 L38 21.2 L34 18.8 L30 21.2 L31.1 16.7 L27.5 13.7 L32.2 13.3 Z"
      fill="#FFE280"
      stroke="#A86E1C"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Brass detective magnifying glass resting across right corner */}
    <line
      x1="50"
      y1="32"
      x2="59"
      y2="41"
      stroke="#8A5628"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <circle
      cx="45"
      cy="27"
      r="7.5"
      fill="url(#grb-lens)"
      stroke="#C6892C"
      strokeWidth="2.4"
    />
    <path
      d="M41.5 24.5 Q44 22.5 47 23.5"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Chapter 3 Souvenir: Luna's Vintage Brass Tabletop Telescope with Star Charm */
export const LunaTelescopeCounterSvg: React.FC<{
  starfallOn?: boolean;
  className?: string;
}> = ({ starfallOn = true, className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 60 60"
    className={className}
    aria-label="Латунний телескоп Лисички Луни"
  >
    <defs>
      <linearGradient id="lt-brass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCE094" />
        <stop offset="52%" stopColor="#DDA244" />
        <stop offset="100%" stopColor="#A96F20" />
      </linearGradient>
      <linearGradient id="lt-lens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFDF8" />
        <stop offset="55%" stopColor="#B8DDF5" />
        <stop offset="100%" stopColor="#7C6BB8" />
      </linearGradient>
    </defs>
    {/* Contact shadow on honey-wood counter */}
    <ellipse cx="30" cy="54" rx="20" ry="3.8" fill="#4A2B14" opacity="0.28" />
    {/* Wooden tripod legs */}
    <path
      d="M31 32 L17 52 M31 32 L31 53 M31 32 L45 52"
      stroke="#784C2B"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <circle cx="31" cy="31" r="3.4" fill="#C98D32" stroke={INK} strokeWidth="1.5" />
    {/* Angled brass telescope tube aimed skyward */}
    <g transform="translate(31, 25) rotate(-28)">
      <rect
        x="-21"
        y="-5"
        width="38"
        height="10"
        rx="4"
        fill="url(#lt-brass)"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="11"
        y="-6.5"
        width="10"
        height="13"
        rx="2.5"
        fill="#E9B75B"
        stroke={INK}
        strokeWidth="1.9"
      />
      <ellipse cx="21" cy="0" rx="2.6" ry="5.2" fill="url(#lt-lens)" stroke={INK} strokeWidth="1.4" />
      <rect x="-24" y="-3.2" width="5" height="6.4" rx="1.8" fill="#8C5932" stroke={INK} strokeWidth="1.5" />
      <line x1="-12" y1="-2.2" x2="8" y2="-2.2" stroke="#FFF6D4" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    </g>
    {/* Glowing tiny star sparkle above lens when Starfall is ON */}
    {starfallOn && (
      <path
        d="M49 7 L50.6 11 L54.8 11.4 L51.5 14 L52.5 18 L49 15.8 L45.5 18 L46.5 14 L43.2 11.4 L47.4 11 Z"
        fill="#FFE685"
        stroke="#A86E1C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

/** Chapter 4 Souvenir: Traveler Cat's Vintage Brass Pocket Compass */
export const TravelerCompassCounterSvg: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg
    viewBox="0 0 56 56"
    className={className}
    aria-label="Латунний компас Котика-мандрівника"
  >
    <defs>
      <linearGradient id="tc-brass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBE096" />
        <stop offset="55%" stopColor="#DCA242" />
        <stop offset="100%" stopColor="#A66D20" />
      </linearGradient>
    </defs>
    {/* Contact shadow on honey-wood counter */}
    <ellipse cx="28" cy="50" rx="18" ry="3.8" fill="#4A2B14" opacity="0.28" />
    {/* Top brass ring loop */}
    <circle cx="28" cy="9" r="4.5" fill="none" stroke="#C5892E" strokeWidth="2.4" />
    <rect x="24.5" y="12" width="7" height="4" rx="1.5" fill="url(#tc-brass)" stroke={INK} strokeWidth="1.5" />
    {/* Outer brass compass case */}
    <circle cx="28" cy="31" r="17.5" fill="url(#tc-brass)" stroke={INK} strokeWidth="2.1" />
    {/* Cream parchment compass dial */}
    <circle cx="28" cy="31" r="13.5" fill="#FFF9EC" stroke="#9E6E30" strokeWidth="1.4" />
    {/* Subtle N/E/S/W ticks */}
    <g stroke="#9E7342" strokeWidth="1.4" strokeLinecap="round">
      <line x1="28" y1="19.5" x2="28" y2="22" />
      <line x1="28" y1="40" x2="28" y2="42.5" />
      <line x1="16.5" y1="31" x2="19" y2="31" />
      <line x1="37" y1="31" x2="39.5" y2="31" />
    </g>
    {/* Red-north & slate-south magnetic needle */}
    <g transform="translate(28, 31) rotate(24)">
      <path d="M0 -9.5 L3.2 0 L-3.2 0 Z" fill="#E05C6E" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M0 9.5 L3.2 0 L-3.2 0 Z" fill="#6F8CA3" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <circle cx="0" cy="0" r="2.2" fill="#F6D16E" stroke={INK} strokeWidth="1.1" />
    </g>
    {/* Soft glass highlight arc */}
    <path d="M19 25 Q24 20 31 20.5" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.82" />
  </svg>
);
