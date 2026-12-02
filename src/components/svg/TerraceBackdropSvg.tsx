import React, { useId } from 'react';
import type { WeatherType } from '../../types/game';

interface TerraceBackdropSvgProps {
  weather: WeatherType;
  isEvening?: boolean;
  className?: string;
}

/**
 * Lush cozy Summer Garden Terrace backdrop for KittyCaffe («Мур-Лате 2.0» Wave 4).
 * Wooden garden pergola with trailing ivy & jasmine, pastel blush-cream striped café awning,
 * warm glowing amber string lights, blooming hydrangea courtyard, and responsive sky/weather lighting!
 */
export const TerraceBackdropSvg: React.FC<TerraceBackdropSvgProps> = ({
  weather,
  isEvening = false,
  className = 'h-full w-full',
}) => {
  const uid = useId().replace(/:/g, '');

  const skyTop =
    weather === 'snowy'
      ? '#C7DCEE'
      : weather === 'rainy'
        ? '#B4C9DA'
        : isEvening
          ? '#F6B98E'
          : '#A9DCF4';
  const skyMid =
    weather === 'snowy'
      ? '#E7F1F8'
      : weather === 'rainy'
        ? '#D4E0E9'
        : isEvening
          ? '#FCE0B2'
          : '#DDF3FB';
  const skyBot =
    weather === 'snowy'
      ? '#F7FAFC'
      : weather === 'rainy'
        ? '#E6ECEF'
        : isEvening
          ? '#FFF3D4'
          : '#FFF7E0';

  const hedgeMain = weather === 'snowy' ? '#7E9C8B' : '#65A472';
  const hedgeDeep = weather === 'snowy' ? '#5E7A6A' : '#467D54';

  return (
    <svg
      viewBox="0 0 1200 660"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-label="Літня садова тераса кав’ярні Мур-Лате"
    >
      <defs>
        <linearGradient id={`tr-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="58%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`tr-wood-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B87B47" />
          <stop offset="48%" stopColor="#9E6234" />
          <stop offset="100%" stopColor="#7C4822" />
        </linearGradient>
        <linearGradient id={`tr-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C98A54" />
          <stop offset="55%" stopColor="#A66A39" />
          <stop offset="100%" stopColor="#7F4A23" />
        </linearGradient>
        <radialGradient id={`tr-sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFE89E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFE89E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`tr-bulb-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFD275" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`tr-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9D6B5" />
          <stop offset="100%" stopColor="#CCA473" />
        </linearGradient>
      </defs>

      {/* Open Courtyard Sky */}
      <rect x="0" y="0" width="1200" height="660" fill={`url(#tr-sky-${uid})`} />

      {/* Warm Golden Sun / Sunset Glow in Open Courtyard Sky */}
      {weather === 'sunny' && (
        <g>
          <circle cx="620" cy="188" r="170" fill={`url(#tr-sun-${uid})`} />
          <circle cx="620" cy="188" r="36" fill="#FFFBE2" opacity="0.88" />
          {/* Soft dappled sunbeams slanting across terrace */}
          <polygon
            points="440,80 610,80 410,600 220,600"
            fill="#FFF7CC"
            opacity="0.16"
          />
          <polygon
            points="660,80 820,80 680,600 500,600"
            fill="#FFF7CC"
            opacity="0.14"
          />
        </g>
      )}

      {/* Soft Pastel Clouds */}
      <g fill="#FFFFFF" opacity={weather === 'sunny' ? '0.82' : '0.62'}>
        <ellipse cx="420" cy="150" rx="74" ry="24" />
        <ellipse cx="465" cy="142" rx="54" ry="22" />
        <ellipse cx="775" cy="164" rx="82" ry="25" />
        <ellipse cx="730" cy="154" rx="48" ry="20" />
      </g>

      {/* Distant Rolling Garden Meadow & Cottage Cypresses */}
      <path
        d="M0 440 Q280 356 600 392 Q920 350 1200 420 L1200 660 L0 660 Z"
        fill={weather === 'snowy' ? '#DCE8EE' : '#96C98F'}
      />
      <path
        d="M0 475 Q360 408 660 438 Q950 404 1200 462 L1200 660 L0 660 Z"
        fill={hedgeMain}
      />

      {/* Lush Garden Hedges & Blooming Pastel Hydrangeas along Courtyard Fence */}
      <g>
        {[140, 260, 390, 520, 660, 790, 920, 1060].map((hx, i) => (
          <circle
            key={i}
            cx={hx}
            cy={466 + (i % 2) * 14}
            r={68 + (i % 3) * 10}
            fill={i % 2 === 0 ? hedgeMain : hedgeDeep}
          />
        ))}
        {/* Pastel pink, lavender & cream hydrangea flower clusters */}
        {[
          { x: 250, y: 454, c: '#F8C6D8' },
          { x: 350, y: 468, c: '#D8C7F2' },
          { x: 465, y: 458, c: '#FFF4D4' },
          { x: 745, y: 460, c: '#F8C6D8' },
          { x: 860, y: 452, c: '#D5E5FA' },
          { x: 965, y: 466, c: '#FCE0A8' },
        ].map((fl, idx) => (
          <g key={idx}>
            <circle cx={fl.x} cy={fl.y} r="18" fill={fl.c} opacity="0.92" />
            <circle cx={fl.x - 11} cy={fl.y + 6} r="12" fill={fl.c} opacity="0.88" />
            <circle cx={fl.x + 12} cy={fl.y + 5} r="12" fill={fl.c} opacity="0.88" />
            <circle cx={fl.x} cy={fl.y - 8} r="10" fill="#FFFDF8" opacity="0.45" />
          </g>
        ))}
      </g>

      {/* Cozy Cream Wooden Terrace Balustrade Fence & Warm Stone Courtyard Floor */}
      <rect x="0" y="510" width="1200" height="150" fill={`url(#tr-ground-${uid})`} />
      <rect x="0" y="492" width="1200" height="14" fill="#FBF3E4" stroke="#8C6342" strokeWidth="2.4" />
      {Array.from({ length: 19 }).map((_, idx) => (
        <rect
          key={idx}
          x={28 + idx * 62}
          y="506"
          width="14"
          height="58"
          rx="3"
          fill="#F7EAD6"
          stroke="#9B714E"
          strokeWidth="1.6"
        />
      ))}

      {/* LEFT & RIGHT HONEY-OAK GARDEN PERGOLA COLUMNS */}
      <rect x="0" y="0" width="128" height="660" fill={`url(#tr-wood-${uid})`} stroke="#5A3318" strokeWidth="3" />
      <rect x="1072" y="0" width="128" height="660" fill={`url(#tr-wood-${uid})`} stroke="#5A3318" strokeWidth="3" />
      {/* Pergola Top Crossbeam */}
      <rect x="0" y="0" width="1200" height="58" fill={`url(#tr-beam-${uid})`} stroke="#5A3318" strokeWidth="3" />

      {/* Pastel Blush & Cream Striped Café Awning Scallops along Top */}
      <g>
        {Array.from({ length: 12 }).map((_, idx) => (
          <path
            key={idx}
            d={`M${idx * 100} 44 L${(idx + 1) * 100} 44 L${(idx + 1) * 100} 86 Q${idx * 100 + 50} 106 ${idx * 100} 86 Z`}
            fill={idx % 2 === 0 ? '#F7C7D4' : '#FFF7EA'}
            stroke="#8F5D46"
            strokeWidth="2"
          />
        ))}
      </g>

      {/* Warm Glowing Amber Terrace Fairy String Lights draping across the Pergola */}
      <path
        d="M110 92 Q360 162 600 112 Q840 162 1090 92"
        fill="none"
        stroke="#6B472E"
        strokeWidth="2.6"
      />
      {[
        [185, 114],
        [285, 134],
        [390, 136],
        [495, 124],
        [600, 114],
        [705, 124],
        [810, 136],
        [915, 134],
        [1015, 114],
      ].map(([bx, by], idx) => (
        <g key={idx}>
          <circle
            cx={bx}
            cy={by + 7}
            r={isEvening || weather !== 'sunny' ? '26' : '18'}
            fill={`url(#tr-bulb-${uid})`}
            className="animate-lamp-pulse"
          />
          <circle
            cx={bx}
            cy={by + 7}
            r="6.5"
            fill="#FFF7C8"
            stroke="#B67E2C"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Lush Trailing Ivy & White Jasmine Vines framing Left & Right Pergola Pillars */}
      <g>
        {[
          { x: 130, y: 120, r: 22 },
          { x: 146, y: 168, r: -14 },
          { x: 124, y: 218, r: 18 },
          { x: 144, y: 274, r: -20 },
          { x: 1068, y: 126, r: -22 },
          { x: 1052, y: 174, r: 16 },
          { x: 1072, y: 226, r: -18 },
          { x: 1054, y: 280, r: 22 },
        ].map((v, i) => (
          <g key={i} transform={`translate(${v.x}, ${v.y}) rotate(${v.r})`}>
            <ellipse cx="0" cy="0" rx="26" ry="13" fill="#59A368" stroke="#2D6239" strokeWidth="1.8" />
            <ellipse cx="14" cy="10" rx="16" ry="8" fill="#74BF81" stroke="#2D6239" strokeWidth="1.4" />
            {i % 2 === 0 && (
              <circle cx="-6" cy="-4" r="6" fill="#FFFDF8" stroke="#9B826E" strokeWidth="1.2" />
            )}
          </g>
        ))}
      </g>

      {/* Left & Right Terracotta Flower Planters on Terrace Rail */}
      <g transform="translate(152, 434)">
        <ellipse cx="52" cy="40" rx="46" ry="20" fill="#559E64" stroke="#2D6239" strokeWidth="2" />
        <circle cx="32" cy="34" r="7" fill="#E84B6E" />
        <circle cx="56" cy="28" r="7.5" fill="#F8C84A" />
        <circle cx="74" cy="36" r="7" fill="#E84B6E" />
        <path d="M10 46 L94 46 L86 80 L18 80 Z" fill="#DA895E" stroke="#6E4026" strokeWidth="2.4" />
      </g>
      <g transform="translate(944, 434)">
        <ellipse cx="52" cy="40" rx="46" ry="20" fill="#559E64" stroke="#2D6239" strokeWidth="2" />
        <circle cx="30" cy="35" r="7.5" fill="#D4B2F2" />
        <circle cx="52" cy="28" r="8" fill="#FFFDF8" />
        <circle cx="72" cy="35" r="7.5" fill="#D4B2F2" />
        <path d="M10 46 L94 46 L86 80 L18 80 Z" fill="#DA895E" stroke="#6E4026" strokeWidth="2.4" />
      </g>

      {/* Subtle Rainy/Snowy Terrace Weather Atmosphere */}
      {weather === 'rainy' && (
        <g stroke="#B8D7EC" strokeWidth="2.2" strokeLinecap="round" opacity="0.6">
          {[190, 290, 390, 490, 590, 690, 790, 890, 990].map((rx, i) => (
            <line
              key={i}
              x1={rx}
              y1={140 + (i % 3) * 40}
              x2={rx - 18}
              y2={188 + (i % 3) * 40}
              className="animate-rain"
              style={{ animationDelay: `${-(i * 0.21)}s` }}
            />
          ))}
        </g>
      )}
      {weather === 'snowy' && (
        <g fill="#FFFFFF" opacity="0.9">
          {[175, 255, 345, 435, 525, 615, 705, 795, 885, 975, 1035].map((sx, i) => (
            <circle
              key={i}
              cx={sx}
              cy={130 + (i % 4) * 52}
              r={4 + (i % 3) * 2}
              className={i % 2 === 0 ? 'animate-snow-mid' : 'animate-snow-near'}
              style={{ animationDelay: `${-(i * 0.65)}s` }}
            />
          ))}
        </g>
      )}
    </svg>
  );
};
