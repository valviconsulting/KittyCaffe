import React, { useId } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import type { PreparedPastry } from '../../types/game';
import { RasterSprite } from '../common/AssetIllustration';

interface PastrySvgProps {
  pastry: PreparedPastry;
  showPlate?: boolean;
  className?: string;
}

function resolvePastryRaster(
  pastry: PreparedPastry,
  showPlate: boolean
): string | null {
  switch (pastry.type) {
    case 'croissant':
      return CAFE_ASSETS.pastries.croissant ?? null;
    case 'cookie':
      return CAFE_ASSETS.pastries.cookie ?? null;
    case 'carrot_cake':
      return CAFE_ASSETS.pastries.carrot_cake ?? null;
    case 'donut':
      if (pastry.glaze === 'pink') return CAFE_ASSETS.pastries.donut_pink ?? null;
      if (pastry.glaze === 'chocolate') return CAFE_ASSETS.pastries.donut_chocolate ?? null;
      if (pastry.glaze === 'caramel') return CAFE_ASSETS.pastries.donut_caramel ?? null;
      return null;
    case 'waffle':
      if (pastry.topping === 'honey') return CAFE_ASSETS.pastries.waffle_honey ?? null;
      if (pastry.topping === 'berry') return CAFE_ASSETS.pastries.waffle_berry ?? null;
      return null;
    case 'pizza':
      // Show realistic artisan pizza in showcase buttons; keep interactive dynamic toppings on the live plate
      return !showPlate ? (CAFE_ASSETS.pastries.pizza ?? null) : null;
    default:
      return null;
  }
}

export const PastrySvg: React.FC<PastrySvgProps> = ({
  pastry,
  showPlate = true,
  className = 'w-28 h-24',
}) => {
  const uid = useId().replace(/:/g, '');
  const rasterSrc = resolvePastryRaster(pastry, showPlate);

  if (rasterSrc) {
    const isWarmedCroissant = pastry.type === 'croissant' && pastry.warmed;
    const showExtraSprinkles =
      pastry.type === 'donut' &&
      pastry.sprinkles &&
      pastry.glaze !== 'pink';

    return (
      <div
        className={`relative inline-flex items-center justify-center ${className}`}
        role="img"
        aria-label="Десерт"
      >
        {showPlate && (
          <svg
            viewBox="0 0 150 48"
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[38%]"
            aria-hidden="true"
          >
            <ellipse cx="75" cy="30" rx="64" ry="13" fill="#5A361B" opacity="0.2" />
            <ellipse
              cx="75"
              cy="26"
              rx="62"
              ry="13"
              fill="#FFFDF9"
              stroke="#C9A886"
              strokeWidth="2.4"
            />
            <ellipse cx="75" cy="26" rx="46" ry="8.5" fill="#F6E9D7" opacity="0.7" />
          </svg>
        )}
        <RasterSprite
          src={rasterSrc}
          className={`relative z-10 ${
            showPlate ? 'h-[82%] w-[82%] -translate-y-1' : 'h-full w-full'
          } drop-shadow-[0_3px_4px_rgba(90,54,28,0.24)] ${
            isWarmedCroissant ? 'brightness-[1.03] saturate-[1.12]' : ''
          }`}
        />
        {isWarmedCroissant && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 right-2 z-20 animate-pulse text-xs"
          >
            ✨
          </span>
        )}
        {showExtraSprinkles && (
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            <g strokeLinecap="round" strokeWidth="3.2">
              <line x1="34" y1="36" x2="39" y2="33" stroke="#FF8CB4" />
              <line x1="60" y1="33" x2="65" y2="37" stroke="#FFE173" />
              <line x1="46" y1="28" x2="52" y2="27" stroke="#8CE4D6" />
              <line x1="68" y1="48" x2="72" y2="44" stroke="#FFFDF8" />
              <line x1="30" y1="50" x2="34" y2="54" stroke="#FFE173" />
              <line x1="52" y1="62" x2="58" y2="60" stroke="#FF8CB4" />
              <line x1="40" y1="60" x2="44" y2="64" stroke="#8CE4D6" />
            </g>
          </svg>
        )}
      </div>
    );
  }

  return (
    <svg viewBox="0 0 150 120" className={className} aria-label="Десерт">
      <defs>
        {/* Glazed porcelain plate */}
        <radialGradient id={`pl-glaze-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#FAF1E4" />
          <stop offset="100%" stopColor="#E7D4BE" />
        </radialGradient>
        {/* Flaky baked croissant crust gradients (cool butter vs warm toasted honey-amber) */}
        <radialGradient id={`cr-warm-${uid}`} cx="38%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#F9C676" />
          <stop offset="48%" stopColor="#DF8B36" />
          <stop offset="100%" stopColor="#A65518" />
        </radialGradient>
        <radialGradient id={`cr-cool-${uid}`} cx="38%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FDE5B3" />
          <stop offset="52%" stopColor="#EEBE78" />
          <stop offset="100%" stopColor="#C48B44" />
        </radialGradient>
        {/* Baked golden-brown cookie dough */}
        <radialGradient id={`ck-dough-${uid}`} cx="40%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#F4C788" />
          <stop offset="65%" stopColor="#DE9D56" />
          <stop offset="100%" stopColor="#B36E30" />
        </radialGradient>
        {/* Soft fried golden donut dough */}
        <radialGradient id={`dn-dough-${uid}`} cx="40%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FBE0A8" />
          <stop offset="55%" stopColor="#EDB66C" />
          <stop offset="100%" stopColor="#C6803A" />
        </radialGradient>
        {/* Glossy pink & dark-chocolate donut glazes */}
        <linearGradient id={`dn-pink-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB9CE" />
          <stop offset="55%" stopColor="#F489A8" />
          <stop offset="100%" stopColor="#D96588" />
        </linearGradient>
        <linearGradient id={`dn-choc-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8C5331" />
          <stop offset="55%" stopColor="#65361B" />
          <stop offset="100%" stopColor="#46220E" />
        </linearGradient>
        <linearGradient id={`dn-cara-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9CB78" />
          <stop offset="55%" stopColor="#D98B32" />
          <stop offset="100%" stopColor="#A65A16" />
        </linearGradient>
        {/* Crispy golden Belgian waffle gradient */}
        <linearGradient id={`wf-dough-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE09A" />
          <stop offset="55%" stopColor="#E6AE56" />
          <stop offset="100%" stopColor="#B87628" />
        </linearGradient>
        {/* Spiced carrot muffin & cream-cheese swirl */}
        <radialGradient id={`cc-dome-${uid}`} cx="42%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F2A45A" />
          <stop offset="65%" stopColor="#D77B34" />
          <stop offset="100%" stopColor="#A55219" />
        </radialGradient>
        <linearGradient id={`cc-cream-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#FFF7EB" />
          <stop offset="100%" stopColor="#E6D0B8" />
        </linearGradient>
        {/* Hand-tossed mini-pizza dough, crust & sauce gradients */}
        <radialGradient id={`pz-crust-raw-${uid}`} cx="40%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FDECC8" />
          <stop offset="62%" stopColor="#EFC98E" />
          <stop offset="100%" stopColor="#C9985A" />
        </radialGradient>
        <radialGradient id={`pz-crust-baked-${uid}`} cx="40%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FAD082" />
          <stop offset="58%" stopColor="#DF923F" />
          <stop offset="100%" stopColor="#A65A1E" />
        </radialGradient>
        <radialGradient id={`pz-sauce-${uid}`} cx="45%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#E95A42" />
          <stop offset="72%" stopColor="#C93E2A" />
          <stop offset="100%" stopColor="#9C2B1B" />
        </radialGradient>
        <radialGradient id={`pz-cheese-baked-${uid}`} cx="42%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#FFF7CF" />
          <stop offset="65%" stopColor="#F8DC7B" />
          <stop offset="100%" stopColor="#E5B749" />
        </radialGradient>
      </defs>

      {/* Cozy lace doily + vintage gold-trimmed porcelain dessert plate */}
      {showPlate && (
        <g>
          <ellipse cx="75" cy="100" rx="61" ry="14.5" fill="#5A361B" opacity="0.22" />
          <ellipse
            cx="75"
            cy="95"
            rx="68"
            ry="20"
            fill="#F9E5EC"
            stroke="#D6A2B3"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <ellipse
            cx="75"
            cy="92"
            rx="59"
            ry="16.5"
            fill={`url(#pl-glaze-${uid})`}
            stroke="#CFAF90"
            strokeWidth="2.1"
          />
          <ellipse
            cx="75"
            cy="91.5"
            rx="53.5"
            ry="14.2"
            fill="none"
            stroke="#E7BE6B"
            strokeWidth="1"
            opacity="0.72"
          />
          <ellipse cx="75" cy="90" rx="42" ry="10" fill="#FBF0E2" stroke="#E8CEB3" strokeWidth="1.2" />
          {/* Soft warm contact shadow directly beneath the pastry */}
          <ellipse cx="75" cy="84" rx="38" ry="9.5" fill="#7D4C25" opacity="0.26" />
        </g>
      )}

      {/* CROISSANT (rich flaky laminated golden-brown folds + honey-butter sheen + crumbs) */}
      {pastry.type === 'croissant' && (
        <g>
          {pastry.warmed && (
            <>
              <ellipse cx="75" cy="68" rx="48" ry="26" fill="#FFD38C" opacity="0.32" />
              <g fill="none" stroke="#DC965B" strokeWidth="2.4" strokeLinecap="round" opacity="0.88">
                <path className="animate-steam-1" d="M55 38 Q50 28 56 18" />
                <path className="animate-steam-2" d="M75 34 Q81 24 74 14" />
                <path className="animate-steam-3" d="M95 38 Q90 28 96 18" />
              </g>
            </>
          )}
          <g transform="translate(0, 6)">
            {/* Crescent tapered golden ends */}
            <path
              d="M31 76 Q24 55 44 46 L55 72 Q42 82 31 76 Z"
              fill={pastry.warmed ? `url(#cr-warm-${uid})` : `url(#cr-cool-${uid})`}
              stroke={pastry.warmed ? '#7D4111' : '#A87437'}
              strokeWidth="1.9"
            />
            <path
              d="M119 76 Q126 55 106 46 L95 72 Q108 82 119 76 Z"
              fill={pastry.warmed ? `url(#cr-warm-${uid})` : `url(#cr-cool-${uid})`}
              stroke={pastry.warmed ? '#7D4111' : '#A87437'}
              strokeWidth="1.9"
            />
            {/* Side laminated folds with warm toasted depth */}
            <ellipse
              cx="53"
              cy="61"
              rx="18.5"
              ry="16"
              transform="rotate(-22 53 61)"
              fill={pastry.warmed ? `url(#cr-warm-${uid})` : `url(#cr-cool-${uid})`}
              stroke={pastry.warmed ? '#7D4111' : '#A87437'}
              strokeWidth="1.9"
            />
            <ellipse
              cx="97"
              cy="61"
              rx="18.5"
              ry="16"
              transform="rotate(22 97 61)"
              fill={pastry.warmed ? `url(#cr-warm-${uid})` : `url(#cr-cool-${uid})`}
              stroke={pastry.warmed ? '#7D4111' : '#A87437'}
              strokeWidth="1.9"
            />
            {/* Center plump laminated crown */}
            <ellipse
              cx="75"
              cy="56"
              rx="23"
              ry="20.5"
              fill={pastry.warmed ? `url(#cr-warm-${uid})` : `url(#cr-cool-${uid})`}
              stroke={pastry.warmed ? '#7D4111' : '#A87437'}
              strokeWidth="2"
            />
            {/* Crisp flaky laminated pastry layers & glossy egg-wash highlights */}
            <path
              d="M60 44 Q75 37 90 44"
              fill="none"
              stroke="#FFF6E2"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.86"
            />
            <path
              d="M57 54 Q75 49 93 54"
              fill="none"
              stroke={pastry.warmed ? '#8A4412' : '#B97E3B'}
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M62 63 Q75 59 88 63"
              fill="none"
              stroke="#FFE7BA"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.58"
            />
            <path
              d="M44 54 Q52 48 59 52 M91 52 Q98 48 106 54"
              fill="none"
              stroke="#FFF2D6"
              strokeWidth="2.3"
              strokeLinecap="round"
              opacity="0.68"
            />
            {/* Delicate flaky pastry crumbs on plate */}
            {showPlate && (
              <g fill={pastry.warmed ? '#B86924' : '#C99552'} opacity="0.78">
                <circle cx="43" cy="83" r="1.7" />
                <circle cx="51" cy="86" r="1.2" />
                <circle cx="99" cy="86" r="1.1" />
                <circle cx="106" cy="83" r="1.6" />
              </g>
            )}
          </g>
        </g>
      )}

      {/* CHOCOLATE CHIP COOKIE (handmade bumpy edge + glossy dark chocolate chunks + crumbs) */}
      {pastry.type === 'cookie' && (
        <g transform="translate(0, 6)">
          {/* Thick baked bottom rim */}
          <path
            d="M37 70 C36 56 53 45 75 45 C97 45 114 56 113 70 C112 83 95 92 75 92 C55 92 38 83 37 70 Z"
            fill="#BD7939"
            stroke="#844E1E"
            strokeWidth="2"
          />
          {/* Handmade organic top cookie surface */}
          <path
            d="M38 65 C37 51 54 41 75 41 C96 41 113 51 112 65 C111 78 94 86 75 86 C56 86 39 78 38 65 Z"
            fill={`url(#ck-dough-${uid})`}
            stroke="#8D5522"
            strokeWidth="1.9"
          />
          {/* Subtle dough dimples & golden top highlight */}
          <path
            d="M52 50 Q72 44 92 49"
            fill="none"
            stroke="#FCE1B0"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Melted chocolate chunks with glossy shine */}
          {[
            { cx: 56, cy: 60, rx: 5.8, ry: 4.1, fill: '#572D16' },
            { cx: 74, cy: 53, rx: 5.2, ry: 3.9, fill: '#4E2712' },
            { cx: 94, cy: 61, rx: 5.8, ry: 4.1, fill: '#5B3018' },
            { cx: 66, cy: 72, rx: 5.8, ry: 4.3, fill: '#4A2410' },
            { cx: 86, cy: 73, rx: 5.2, ry: 3.8, fill: '#572D16' },
            { cx: 82, cy: 61, rx: 3.6, ry: 3.1, fill: '#67371C' },
            { cx: 51, cy: 71, rx: 3.2, ry: 2.6, fill: '#522914' },
          ].map((ch, idx) => (
            <g key={idx}>
              <ellipse cx={ch.cx} cy={ch.cy + 1} rx={ch.rx} ry={ch.ry} fill="#8C5324" opacity="0.35" />
              <ellipse cx={ch.cx} cy={ch.cy} rx={ch.rx} ry={ch.ry} fill={ch.fill} />
              <ellipse
                cx={ch.cx - ch.rx * 0.28}
                cy={ch.cy - ch.ry * 0.3}
                rx={ch.rx * 0.32}
                ry={ch.ry * 0.25}
                fill="#B88362"
                opacity="0.72"
              />
            </g>
          ))}
          {showPlate && (
            <g fill="#B67335" opacity="0.75">
              <circle cx="42" cy="87" r="1.6" />
              <circle cx="106" cy="85" r="1.4" />
              <circle cx="111" cy="88" r="1.1" />
            </g>
          )}
        </g>
      )}

      {/* DONUT (plump fried ring + glossy drippy glaze + 3D rainbow sprinkles) */}
      {pastry.type === 'donut' && (
        <g transform="translate(0, 4)">
          {/* Soft golden dough lower cushion + pale fry ring */}
          <ellipse cx="75" cy="69" rx="40.5" ry="26" fill="#D5954D" stroke="#965D26" strokeWidth="2" />
          <ellipse cx="75" cy="66" rx="40" ry="24.5" fill="#FBE6BC" opacity="0.55" />
          <ellipse cx="75" cy="64" rx="39" ry="24" fill={`url(#dn-dough-${uid})`} stroke="#965D26" strokeWidth="1.8" />

          {/* Drippy Glossy Glaze Layer with soft underside shadow */}
          {pastry.glaze !== 'none' && (
            <g>
              <path
                d="M38 64 C38 46 56 40 75 40 C94 40 112 46 112 64 C112 74 104 77 98 72 C92 67 89 79 81 78 C73 77 72 69 66 76 C60 82 51 77 48 71 C45 66 38 73 38 64 Z"
                fill="#6E3B18"
                opacity="0.22"
              />
              <path
                d="M38 62 C38 44 56 38 75 38 C94 38 112 44 112 62 C112 72 104 75 98 70 C92 65 89 77 81 76 C73 75 72 67 66 74 C60 80 51 75 48 69 C45 64 38 71 38 62 Z"
                fill={
                  pastry.glaze === 'pink'
                    ? `url(#dn-pink-${uid})`
                    : pastry.glaze === 'caramel'
                      ? `url(#dn-cara-${uid})`
                      : `url(#dn-choc-${uid})`
                }
                stroke={
                  pastry.glaze === 'pink'
                    ? '#C05A78'
                    : pastry.glaze === 'caramel'
                      ? '#995314'
                      : '#3F1F0E'
                }
                strokeWidth="1.7"
              />
              {/* Specular glossy glaze highlights */}
              <path
                d="M50 49 Q63 42 80 43.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity={pastry.glaze === 'chocolate' ? '0.38' : '0.68'}
              />
              <path
                d="M92 48 Q99 51 103 57"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity={pastry.glaze === 'chocolate' ? '0.26' : '0.52'}
              />
            </g>
          )}

          {/* Donut Center Hole */}
          <ellipse
            cx="75"
            cy="60"
            rx="13"
            ry="8"
            fill={showPlate ? '#F8EADC' : '#FFF8F0'}
            stroke="#965D26"
            strokeWidth="2"
          />

          {/* Colorful Rainbow Sprinkles */}
          {pastry.sprinkles && (
            <g strokeLinecap="round" strokeWidth="3.4">
              <line x1="48" y1="54" x2="53" y2="57" stroke="#FFE45E" />
              <line x1="59" y1="45" x2="65" y2="46" stroke="#78DFB6" />
              <line x1="83" y1="44" x2="89" y2="47" stroke="#FF7CA3" />
              <line x1="97" y1="53" x2="102" y2="57" stroke="#7CCDF0" />
              <line x1="92" y1="67" x2="98" y2="65" stroke="#FFE45E" />
              <line x1="56" y1="68" x2="61" y2="71" stroke="#7CCDF0" />
              <line x1="74" y1="73" x2="80" y2="73" stroke="#78DFB6" />
              <line x1="46" y1="63" x2="50" y2="61" stroke="#FFFFFF" />
              <line x1="100" y1="61" x2="104" y2="59" stroke="#FFF8F0" />
            </g>
          )}
        </g>
      )}

      {/* CARROT CAKE MUFFIN WITH SHADED CREAM FROSTING & GLOSSY FONDANT CARROT */}
      {pastry.type === 'carrot_cake' && (
        <g transform="translate(0, 5)">
          {/* Fluted kraft cupcake liner */}
          <path
            d="M44 58 L106 58 L98 86 Q96 90 90 90 L60 90 Q54 90 52 86 Z"
            fill="#F1CD99"
            stroke="#8F5D30"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <g stroke="#C6945A" strokeWidth="1.7" strokeLinecap="round">
            <line x1="56" y1="60" x2="60" y2="87" />
            <line x1="66" y1="60" x2="68" y2="88" />
            <line x1="75" y1="60" x2="75" y2="88" />
            <line x1="84" y1="60" x2="82" y2="88" />
            <line x1="94" y1="60" x2="90" y2="87" />
          </g>
          {/* Spiced carrot muffin dome */}
          <path
            d="M41 59 C40 42 54 34 75 34 C96 34 110 42 109 59 Z"
            fill={`url(#cc-dome-${uid})`}
            stroke="#844314"
            strokeWidth="1.9"
          />
          <circle cx="56" cy="50" r="2" fill="#A54D14" />
          <circle cx="94" cy="51" r="2" fill="#A54D14" />
          <circle cx="66" cy="54" r="1.8" fill="#F4B86E" />
          <circle cx="84" cy="54" r="1.6" fill="#8C3E10" />
          {/* Lush shaded cream-cheese frosting swirl */}
          <ellipse cx="75" cy="40" rx="34" ry="12" fill={`url(#cc-cream-${uid})`} stroke="#C7AC95" strokeWidth="1.6" />
          <ellipse cx="75" cy="31" rx="24" ry="10" fill={`url(#cc-cream-${uid})`} stroke="#C7AC95" strokeWidth="1.5" />
          <path d="M62 24 Q75 12 88 24 Q75 29 62 24 Z" fill={`url(#cc-cream-${uid})`} stroke="#C7AC95" strokeWidth="1.4" />
          <path d="M56 37 Q70 33 84 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          {/* Adorable glossy fondant carrot */}
          <g transform="translate(76, 22) rotate(-18)">
            <path d="M-8 0 L-14 -4 M-8 0 L-15 1 M-8 0 L-13 5" stroke="#4D945E" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M-9 -5 Q4 -4 14 0 Q4 5 -9 5 Z" fill="#F48A36" stroke="#964912" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M-5 -2 Q2 -2 7 -0.5" fill="none" stroke="#FFD6A6" strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
          </g>
        </g>
      )}

      {/* BELGIAN WAFFLE WITH DEEP GOLDEN GRID POCKETS & GLOSSY HONEY / BERRY / CHOCOLATE TOPPING */}
      {pastry.type === 'waffle' && (
        <g transform="translate(0, 6)">
          {/* Warm rising steam */}
          <g fill="none" stroke="#DC965B" strokeWidth="1.9" strokeLinecap="round" opacity="0.65">
            <path className="animate-steam-1" d="M58 36 Q53 27 59 19" />
            <path className="animate-steam-2" d="M88 34 Q93 25 87 17" />
          </g>
          {/* Thick crispy waffle lower edge */}
          <rect
            x="37"
            y="50"
            width="76"
            height="40"
            rx="11"
            fill="#B77526"
            stroke="#7B4812"
            strokeWidth="2"
          />
          {/* Top golden baked Belgian waffle surface */}
          <rect
            x="37"
            y="44"
            width="76"
            height="39"
            rx="11"
            fill={`url(#wf-dough-${uid})`}
            stroke="#8B5318"
            strokeWidth="1.9"
          />
          {/* Deep 4x2 Belgian waffle pockets with shaded depth */}
          {[45, 62, 79, 96].map((wx) =>
            [50, 65].map((wy) => (
              <g key={`${wx}-${wy}`}>
                <rect
                  x={wx}
                  y={wy}
                  width="11.5"
                  height="10"
                  rx="2.6"
                  fill="#B67325"
                  stroke="#945819"
                  strokeWidth="1"
                />
                <rect
                  x={wx + 1.4}
                  y={wy + 1.6}
                  width="8.8"
                  height="6.8"
                  rx="1.8"
                  fill="#D6943F"
                  opacity="0.72"
                />
              </g>
            ))
          )}

          {/* Topping 1: Golden Honey Drizzle + Melting Butter Pat */}
          {pastry.topping === 'honey' && (
            <g>
              <path
                d="M47 54 Q61 61 75 53 Q89 62 103 55 Q95 72 78 68 Q62 76 49 66 Z"
                fill="#F6B836"
                fillOpacity="0.82"
                stroke="#B87612"
                strokeWidth="1.2"
              />
              <rect
                x="66"
                y="52"
                width="18"
                height="13"
                rx="3"
                transform="rotate(-12 75 58)"
                fill="#FFF4B3"
                stroke="#CFA43E"
                strokeWidth="1.4"
              />
              <line x1="69" y1="56" x2="80" y2="54" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            </g>
          )}

          {/* Topping 2: Glossy Strawberry Jam + Seeded Berries, Blueberries & Mint Leaf */}
          {pastry.topping === 'berry' && (
            <g>
              <path
                d="M46 58 C54 49 69 49 76 54 C84 48 100 50 104 59 C106 69 92 77 77 72 C62 78 44 69 46 58 Z"
                fill="#E34C71"
                fillOpacity="0.88"
                stroke="#9C2342"
                strokeWidth="1.3"
              />
              {/* Seeded strawberry halves with glossy specular arcs */}
              <g>
                <ellipse cx="63" cy="60" rx="6.4" ry="4.8" fill="#F25B7E" stroke="#9C2342" strokeWidth="1.1" />
                <ellipse cx="61" cy="58.5" rx="2.4" ry="1.1" fill="#FFD3DF" opacity="0.8" />
                <circle cx="64.5" cy="61" r="0.65" fill="#FFF3C8" />
                <circle cx="61.5" cy="62" r="0.65" fill="#FFF3C8" />
              </g>
              <g>
                <ellipse cx="87" cy="61" rx="6.4" ry="4.8" fill="#F25B7E" stroke="#9C2342" strokeWidth="1.1" />
                <ellipse cx="85" cy="59.5" rx="2.4" ry="1.1" fill="#FFD3DF" opacity="0.8" />
                <circle cx="88.5" cy="62" r="0.65" fill="#FFF3C8" />
                <circle cx="85.5" cy="63" r="0.65" fill="#FFF3C8" />
              </g>
              {/* Glossy forest blueberries */}
              <circle cx="53" cy="65" r="3.4" fill="#4E5EA8" stroke="#2D3870" strokeWidth="1" />
              <circle cx="52" cy="63.8" r="1.1" fill="#C7D2FF" opacity="0.85" />
              <circle cx="96" cy="66" r="3.2" fill="#4E5EA8" stroke="#2D3870" strokeWidth="1" />
              <circle cx="95" cy="64.8" r="1" fill="#C7D2FF" opacity="0.85" />
              {/* Whipped cream dollop + fresh mint leaf */}
              <circle cx="75" cy="54" r="5.4" fill="#FFFDF9" stroke="#D8C2B8" strokeWidth="1.2" />
              <path d="M78 49 Q85 43 91 47 Q84 52 78 49 Z" fill="#4BA86A" stroke="#286B3E" strokeWidth="1.1" />
            </g>
          )}

          {/* Topping 3: Rich Melted Chocolate Sauce Zigzag + Mini Hazelnut Crumbs */}
          {pastry.topping === 'chocolate' && (
            <g>
              <path
                d="M45 55 Q56 49 63 63 Q71 75 77 56 Q83 47 90 64 Q96 74 105 58"
                fill="none"
                stroke="#5A2C14"
                strokeWidth="6.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M45 54 Q56 48 63 62 Q71 74 77 55 Q83 46 90 63 Q96 73 105 57"
                fill="none"
                stroke="#874C2A"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.72"
              />
              <circle cx="57" cy="64" r="2.2" fill="#F4D39D" stroke="#8C5A2B" strokeWidth="0.8" />
              <circle cx="77" cy="68" r="2.2" fill="#F4D39D" stroke="#8C5A2B" strokeWidth="0.8" />
              <circle cx="94" cy="54" r="2" fill="#F4D39D" stroke="#8C5A2B" strokeWidth="0.8" />
            </g>
          )}
        </g>
      )}

      {/* MINI ARTISAN PIZZA (live dynamic toppings + baked golden crust & rising steam!) */}
      {pastry.type === 'pizza' && (
        <g>
          {pastry.baked && (
            <>
              <ellipse cx="75" cy="68" rx="52" ry="28" fill="#FFD17E" opacity="0.28" />
              <g fill="none" stroke="#DC965B" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
                <path className="animate-steam-1" d="M54 34 Q49 25 55 16" />
                <path className="animate-steam-2" d="M75 30 Q81 21 74 12" />
                <path className="animate-steam-3" d="M96 34 Q91 25 97 16" />
              </g>
            </>
          )}
          <g transform="translate(0, 5)">
            {/* Thick baked pizza underside crust rim */}
            <ellipse
              cx="75"
              cy="69"
              rx="47"
              ry="26.5"
              fill={pastry.baked ? '#B96A27' : '#D5A76B'}
              stroke={pastry.baked ? '#7C4214' : '#9E733E'}
              strokeWidth="2"
            />
            {/* Puffed artisan hand-tossed outer crust */}
            <ellipse
              cx="75"
              cy="64"
              rx="46.5"
              ry="25.5"
              fill={
                pastry.baked
                  ? `url(#pz-crust-baked-${uid})`
                  : `url(#pz-crust-raw-${uid})`
              }
              stroke={pastry.baked ? '#824616' : '#A67A42'}
              strokeWidth="1.9"
            />
            {/* Toasted crust bubbles when baked */}
            {pastry.baked && (
              <g fill="#9F531B" opacity="0.48">
                <ellipse cx="38" cy="59" rx="3.2" ry="1.8" transform="rotate(-18 38 59)" />
                <ellipse cx="111" cy="61" rx="3.4" ry="1.8" transform="rotate(15 111 61)" />
                <ellipse cx="62" cy="43" rx="3.6" ry="1.6" />
                <ellipse cx="92" cy="84" rx="3.5" ry="1.6" />
              </g>
            )}
            {/* Warm tomato sauce base */}
            <ellipse
              cx="75"
              cy="64"
              rx="38.5"
              ry="20"
              fill={`url(#pz-sauce-${uid})`}
              stroke="#992A1B"
              strokeWidth="1.2"
            />
            {/* Melted mozzarella cheese layer */}
            {pastry.toppings.includes('cheese') && (
              <g>
                <path
                  d="M41 64 C41 51 57 46 75 46 C93 46 109 51 109 64 C109 75 94 82 75 82 C56 82 41 75 41 64 Z"
                  fill={
                    pastry.baked
                      ? `url(#pz-cheese-baked-${uid})`
                      : '#FFF8DF'
                  }
                  stroke={pastry.baked ? '#D9A438' : '#E7D5A3'}
                  strokeWidth="1.3"
                  opacity="0.95"
                />
                {pastry.baked && (
                  <g>
                    <g fill="#D68A24" opacity="0.42">
                      <ellipse cx="62" cy="56" rx="5.5" ry="2.6" />
                      <ellipse cx="89" cy="68" rx="6" ry="2.8" />
                      <ellipse cx="73" cy="75" rx="4.5" ry="2.1" />
                      <ellipse cx="51" cy="67" rx="4.2" ry="1.9" />
                    </g>
                    {/* Warm melted cheese specular shine */}
                    <path
                      d="M55 52 Q65 49 77 51 M82 61 Q92 60 99 64"
                      fill="none"
                      stroke="#FFFDF0"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.68"
                    />
                  </g>
                )}
              </g>
            )}
            {/* Subtle slice score lines when baked */}
            {pastry.baked && (
              <g stroke="#8E4F1D" strokeWidth="1.1" opacity="0.28">
                <line x1="36" y1="64" x2="114" y2="64" />
                <line x1="75" y1="43" x2="75" y2="85" />
                <line x1="48" y1="49" x2="102" y2="79" />
                <line x1="102" y1="49" x2="48" y2="79" />
              </g>
            )}
            {/* Juicy Tomato Slices */}
            {pastry.toppings.includes('tomato') && (
              <g>
                {[
                  { cx: 56, cy: 58 },
                  { cx: 92, cy: 57 },
                  { cx: 74, cy: 65 },
                  { cx: 58, cy: 73 },
                  { cx: 93, cy: 72 },
                ].map((t, idx) => (
                  <g key={idx}>
                    <ellipse
                      cx={t.cx}
                      cy={t.cy}
                      rx="6.6"
                      ry="4.2"
                      fill="#DF3F2D"
                      stroke="#932116"
                      strokeWidth="1.1"
                    />
                    <ellipse cx={t.cx} cy={t.cy} rx="4.2" ry="2.4" fill="#F26E5A" />
                    <circle cx={t.cx - 1.8} cy={t.cy} r="0.8" fill="#FFF3C8" />
                    <circle cx={t.cx + 1.8} cy={t.cy} r="0.8" fill="#FFF3C8" />
                  </g>
                ))}
              </g>
            )}
            {/* Forest Mushroom Slices */}
            {pastry.toppings.includes('mushrooms') && (
              <g>
                {[
                  { x: 64, y: 53, r: -14 },
                  { x: 86, y: 54, r: 16 },
                  { x: 49, y: 65, r: -20 },
                  { x: 100, y: 65, r: 22 },
                  { x: 75, y: 76, r: 6 },
                ].map((m, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${m.x}, ${m.y}) rotate(${m.r})`}
                  >
                    <path
                      d="M-6 0 C-6 -5 6 -5 6 0 Z"
                      fill="#C9A889"
                      stroke="#74543A"
                      strokeWidth="1.1"
                    />
                    <rect
                      x="-2.2"
                      y="0"
                      width="4.4"
                      height="4.4"
                      rx="1.5"
                      fill="#EFE1D1"
                      stroke="#74543A"
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </g>
            )}
            {/* Sunny Pineapple Wedges */}
            {pastry.toppings.includes('pineapple') && (
              <g>
                {[
                  { x: 62, y: 57, r: -15 },
                  { x: 87, y: 58, r: 18 },
                  { x: 54, y: 70, r: 25 },
                  { x: 76, y: 69, r: -8 },
                  { x: 96, y: 69, r: -22 },
                ].map((p, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`}
                  >
                    <path
                      d="M-5.5 3 L0 -4.2 L5.5 3 Z"
                      fill="#FCD34D"
                      stroke="#B87A14"
                      strokeWidth="1.1"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M-2.2 1.2 L0 -1.8 L2.2 1.2"
                      fill="none"
                      stroke="#FFF6C9"
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </g>
            )}
            {/* Sweet Golden Corn Kernels */}
            {pastry.toppings.includes('corn') && (
              <g fill="#F8CA34" stroke="#B68012" strokeWidth="0.9">
                {[
                  [52, 62],
                  [67, 61],
                  [82, 61],
                  [98, 62],
                  [63, 75],
                  [84, 75],
                  [75, 52],
                  [47, 68],
                  [103, 68],
                ].map(([cx, cy], idx) => (
                  <ellipse key={idx} cx={cx} cy={cy} rx="2.7" ry="2" />
                ))}
              </g>
            )}
            {/* Fresh Green Basil Leaves */}
            {pastry.toppings.includes('basil') && (
              <g>
                {[
                  { x: 75, y: 58, r: -18 },
                  { x: 56, y: 66, r: 28 },
                  { x: 94, y: 65, r: -30 },
                  { x: 68, y: 74, r: 14 },
                  { x: 85, y: 72, r: -12 },
                ].map((b, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${b.x}, ${b.y}) rotate(${b.r})`}
                  >
                    <path
                      d="M-6 0 Q0 -4.5 6 0 Q0 4.5 -6 0 Z"
                      fill="#4BA661"
                      stroke="#256134"
                      strokeWidth="1"
                    />
                    <line
                      x1="-4"
                      y1="0"
                      x2="4"
                      y2="0"
                      stroke="#A9E2B6"
                      strokeWidth="0.9"
                    />
                  </g>
                ))}
              </g>
            )}
            {/* Soft warm crust top gloss highlight */}
            <path
              d="M46 47 Q75 39 104 47"
              fill="none"
              stroke="#FFF2D6"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.62"
            />
          </g>
        </g>
      )}
    </svg>
  );
};

interface MiniOvenSvgProps {
  isWarming: boolean;
  isWarmed: boolean;
  className?: string;
}

export const MiniOvenSvg: React.FC<MiniOvenSvgProps> = ({
  isWarming,
  isWarmed,
  className = 'w-32 h-24',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 160 110" className={className} aria-label="Міні-пічка">
      <defs>
        <linearGradient id={`ov-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0F3" />
          <stop offset="55%" stopColor="#FADCE3" />
          <stop offset="100%" stopColor="#EABAC7" />
        </linearGradient>
        <radialGradient id={`ov-glow-${uid}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={isWarming ? '#FFE29E' : isWarmed ? '#FFF5DC' : '#F2E4D9'} />
          <stop offset="100%" stopColor={isWarming ? '#F5A552' : isWarmed ? '#EBD3AF' : '#D9C3B4'} />
        </radialGradient>
      </defs>
      {/* Oven feet */}
      <rect x="22" y="96" width="16" height="8" rx="4" fill="#A66D40" />
      <rect x="122" y="96" width="16" height="8" rx="4" fill="#A66D40" />
      {/* Cute cat ears on mini-oven top */}
      <path d="M26 22 L32 6 L46 18 Z" fill="#F9D5DF" stroke="#BC7688" strokeWidth="2" strokeLinejoin="round" />
      <path d="M134 22 L128 6 L114 18 Z" fill="#F9D5DF" stroke="#BC7688" strokeWidth="2" strokeLinejoin="round" />
      {/* Ceramic enamel oven body */}
      <rect x="14" y="16" width="132" height="82" rx="14" fill={`url(#ov-body-${uid})`} stroke="#BC7688" strokeWidth="2.4" />
      {/* Oven glass window */}
      <rect
        x="24"
        y="28"
        width="84"
        height="58"
        rx="9"
        fill={`url(#ov-glow-${uid})`}
        stroke="#9A6547"
        strokeWidth="2.2"
      />
      {/* Glowing heat bars when warming */}
      {isWarming && (
        <g className="animate-oven-glow">
          <line x1="30" y1="35" x2="102" y2="35" stroke="#FF6B35" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="30" y1="79" x2="102" y2="79" stroke="#FF6B35" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      )}
      {/* Baking rack & tiny croissant inside */}
      <line x1="28" y1="71" x2="104" y2="71" stroke="#8C6146" strokeWidth="2.2" />
      <g transform="translate(44, 48) scale(0.55)">
        <ellipse cx="40" cy="24" rx="22" ry="16" fill={isWarming || isWarmed ? '#DE8C3B' : '#F3CA8B'} stroke="#824612" strokeWidth="2.6" />
        <ellipse cx="18" cy="30" rx="13" ry="11" fill={isWarming || isWarmed ? '#CE7D2F' : '#EAC080'} stroke="#824612" strokeWidth="2.6" />
        <ellipse cx="62" cy="30" rx="13" ry="11" fill={isWarming || isWarmed ? '#CE7D2F' : '#EAC080'} stroke="#824612" strokeWidth="2.6" />
      </g>
      {/* Glass door diagonal reflection */}
      <path d="M32 36 L44 36 L32 54 Z" fill="#FFFFFF" opacity="0.34" />
      {/* Control knobs on right */}
      <circle cx="127" cy="44" r="9" fill="#FFF9F0" stroke="#BC7688" strokeWidth="2" />
      <line x1="127" y1="44" x2={isWarming ? 133 : 127} y2={isWarming ? 40 : 37} stroke="#B65B73" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="127" cy="70" r="6" fill={isWarming ? '#FF7D4D' : isWarmed ? '#65C99A' : '#DFBFC8'} />
    </svg>
  );
};
