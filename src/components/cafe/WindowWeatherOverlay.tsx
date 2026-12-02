import React from 'react';
import type { WeatherType } from '../../types/game';
import { resolveCafeLightingMood } from '../../utils/atmosphere';

interface WindowWeatherOverlayProps {
  weather: WeatherType;
  servedToday?: number;
  guestsTarget?: number;
  isLateAfternoon?: boolean;
  isDayComplete?: boolean;
  /** Chapter 3 magical Starfall / shooting stars window mode */
  starfallActive?: boolean;
}

/**
 * Exact measured glass pane bounds of realistic `bg-cafe.webp` (1680×938 → 168×93.8 viewBox):
 *   x: 60.4..106.8 (width 46.4)
 *   y: 13.4..67.4  (height 54.0)
 *   crossbars: y=29.9, y=50.6; sill: y=67.4
 */
const WIN_X = 60.4;
const WIN_Y = 13.4;
const WIN_W = 46.4;
const WIN_H = 54.0;

/** 2-depth rain streaks spanning x=61..106 (negative delays = instant full-window rain on frame 0!) */
const FAR_RAIN_STREAKS = [
  { x: 62.5, delay: '-0.1s', dur: '1.35s', len: 7.5 },
  { x: 67.8, delay: '-0.62s', dur: '1.48s', len: 6.8 },
  { x: 73.4, delay: '-0.28s', dur: '1.42s', len: 7.2 },
  { x: 79.0, delay: '-0.95s', dur: '1.52s', len: 6.6 },
  { x: 84.6, delay: '-0.44s', dur: '1.38s', len: 7.4 },
  { x: 90.2, delay: '-0.82s', dur: '1.45s', len: 7.0 },
  { x: 95.8, delay: '-0.18s', dur: '1.5s', len: 6.8 },
  { x: 101.4, delay: '-0.74s', dur: '1.4s', len: 7.1 },
  { x: 105.6, delay: '-0.38s', dur: '1.46s', len: 6.9 },
];

const NEAR_RAIN_STREAKS = [
  { x: 64.0, delay: '-0.05s', dur: '0.96s', len: 10.2 },
  { x: 69.2, delay: '-0.32s', dur: '1.08s', len: 9.6 },
  { x: 74.2, delay: '-0.72s', dur: '0.94s', len: 10.8 },
  { x: 78.6, delay: '-0.16s', dur: '1.04s', len: 10.0 },
  { x: 83.2, delay: '-0.56s', dur: '0.98s', len: 10.5 },
  { x: 88.0, delay: '-0.86s', dur: '1.06s', len: 9.8 },
  { x: 92.8, delay: '-0.24s', dur: '0.92s', len: 10.6 },
  { x: 97.6, delay: '-0.64s', dur: '1.02s', len: 9.9 },
  { x: 102.2, delay: '-0.42s', dur: '0.96s', len: 10.3 },
  { x: 71.5, delay: '-0.48s', dur: '1.1s', len: 9.4 },
  { x: 95.0, delay: '-0.08s', dur: '1.0s', len: 10.1 },
];

/** Glossy static + slowly trickling glass raindrops on windowpanes */
const GLASS_DROPLETS = [
  { cx: 66.2, cy: 24.5, r: 0.62 },
  { cx: 73.4, cy: 41.2, r: 0.68 },
  { cx: 79.6, cy: 21.8, r: 0.54 },
  { cx: 88.4, cy: 45.6, r: 0.7 },
  { cx: 95.2, cy: 26.4, r: 0.58 },
  { cx: 100.8, cy: 44.0, r: 0.64 },
  { cx: 69.8, cy: 58.2, r: 0.56 },
  { cx: 81.2, cy: 59.4, r: 0.6 },
  { cx: 96.4, cy: 58.0, r: 0.52 },
];

const RAIN_TRICKLES = [
  { x: 68.4, y: 18, delay: '-0.4s', dur: '4.6s' },
  { x: 78.2, y: 22, delay: '-1.9s', dur: '5.2s' },
  { x: 89.4, y: 17, delay: '-0.9s', dur: '4.9s' },
  { x: 98.6, y: 24, delay: '-2.8s', dur: '5.4s' },
  { x: 74.6, y: 34, delay: '-3.4s', dur: '4.4s' },
];

/** 3-depth parallax winter snowfall spanning x=61..106 (negative delays = lush instant snow across entire pane!) */
const SNOW_FAR_FLAKES = [
  { x: 62.2, r: 0.38, delay: '-0.6s', dur: '8.4s' },
  { x: 65.8, r: 0.32, delay: '-2.6s', dur: '9.1s' },
  { x: 69.6, r: 0.4, delay: '-1.4s', dur: '7.8s' },
  { x: 73.4, r: 0.34, delay: '-4.2s', dur: '8.7s' },
  { x: 77.2, r: 0.38, delay: '-5.8s', dur: '8.2s' },
  { x: 81.0, r: 0.32, delay: '-3.5s', dur: '9.3s' },
  { x: 84.8, r: 0.4, delay: '-6.9s', dur: '8.0s' },
  { x: 88.6, r: 0.36, delay: '-5.1s', dur: '8.9s' },
  { x: 92.4, r: 0.38, delay: '-2.1s', dur: '8.5s' },
  { x: 96.2, r: 0.34, delay: '-4.6s', dur: '9.0s' },
  { x: 100.0, r: 0.4, delay: '-7.2s', dur: '8.1s' },
  { x: 103.8, r: 0.35, delay: '-3.1s', dur: '8.8s' },
];

const SNOW_MID_CRYSTALS = [
  { x: 64.2, scale: 0.85, delay: '-0.9s', dur: '5.6s' },
  { x: 68.5, scale: 0.72, delay: '-2.4s', dur: '6.2s' },
  { x: 72.8, scale: 0.94, delay: '-3.8s', dur: '5.2s' },
  { x: 76.8, scale: 0.78, delay: '-1.5s', dur: '5.9s' },
  { x: 80.6, scale: 0.98, delay: '-4.4s', dur: '5.4s' },
  { x: 85.4, scale: 0.74, delay: '-3.1s', dur: '6.3s' },
  { x: 89.8, scale: 0.9, delay: '-0.6s', dur: '5.5s' },
  { x: 94.0, scale: 0.78, delay: '-2.8s', dur: '6.0s' },
  { x: 98.2, scale: 0.92, delay: '-4.7s', dur: '5.3s' },
  { x: 102.6, scale: 0.76, delay: '-1.9s', dur: '5.8s' },
  { x: 74.6, scale: 0.86, delay: '-5.1s', dur: '5.7s' },
  { x: 91.6, scale: 0.88, delay: '-3.5s', dur: '5.6s' },
];

const SNOW_NEAR_BOKEH = [
  { x: 65.8, r: 1.65, delay: '-0.8s', dur: '4.2s' },
  { x: 71.4, r: 1.9, delay: '-1.9s', dur: '3.8s' },
  { x: 77.2, r: 1.7, delay: '-3.2s', dur: '4.5s' },
  { x: 82.8, r: 2.0, delay: '-1.1s', dur: '3.9s' },
  { x: 88.6, r: 1.75, delay: '-2.6s', dur: '4.3s' },
  { x: 94.4, r: 1.95, delay: '-0.4s', dur: '3.7s' },
  { x: 100.2, r: 1.6, delay: '-3.5s', dur: '4.4s' },
  { x: 79.4, r: 1.8, delay: '-2.2s', dur: '4.1s' },
];

const GOLDEN_MOTES = [
  { cx: 68, cy: 26, r: 0.52, delay: '0s', dur: '5.2s' },
  { cx: 82, cy: 38, r: 0.64, delay: '1.1s', dur: '6.0s' },
  { cx: 76, cy: 52, r: 0.48, delay: '2.3s', dur: '4.8s' },
  { cx: 94, cy: 48, r: 0.58, delay: '0.7s', dur: '5.8s' },
  { cx: 66, cy: 46, r: 0.46, delay: '3.1s', dur: '5.5s' },
  { cx: 102, cy: 60, r: 0.54, delay: '1.8s', dur: '6.2s' },
  { cx: 60, cy: 38, r: 0.44, delay: '2.6s', dur: '5.6s' },
  { cx: 112, cy: 42, r: 0.5, delay: '0.4s', dur: '6.4s' },
  { cx: 88, cy: 28, r: 0.42, delay: '1.5s', dur: '5.4s' },
  { cx: 80, cy: 66, r: 0.56, delay: '2.9s', dur: '5.9s' },
];

/** Twinkling storybook stars strictly inside the realistic central window glass */
const STARFALL_STARS = [
  { cx: 66.2, cy: 19.2, r: 0.58, delay: '0s' },
  { cx: 72.5, cy: 24.0, r: 0.74, delay: '0.6s' },
  { cx: 78.6, cy: 18.0, r: 0.55, delay: '1.2s' },
  { cx: 86.4, cy: 22.8, r: 0.7, delay: '0.3s' },
  { cx: 92.8, cy: 18.6, r: 0.6, delay: '1.7s' },
  { cx: 100.2, cy: 26.2, r: 0.64, delay: '0.9s' },
  { cx: 69.0, cy: 36.8, r: 0.5, delay: '1.4s' },
  { cx: 77.2, cy: 40.4, r: 0.62, delay: '0.2s' },
  { cx: 89.2, cy: 36.2, r: 0.58, delay: '1.1s' },
  { cx: 97.6, cy: 43.0, r: 0.54, delay: '1.8s' },
  { cx: 73.4, cy: 54.4, r: 0.48, delay: '0.7s' },
  { cx: 93.2, cy: 56.0, r: 0.52, delay: '1.5s' },
];

const SHOOTING_STARS = [
  { x1: 68, y1: 16.5, x2: 76.5, y2: 21.5, delay: '0.4s', dur: '4.6s' },
  { x1: 86, y1: 16.0, x2: 95.0, y2: 21.4, delay: '2.1s', dur: '5.4s' },
  { x1: 75, y1: 32.0, x2: 84.0, y2: 37.2, delay: '3.7s', dur: '5.0s' },
];

/**
 * Atmosphere & Realistic Window Weather Director (60 FPS pure-alpha GPU):
 * - Pixel-locked to realistic `bg-cafe.webp` (1680×938) window glass, crossbars, sill & 3 glass lamps.
 * - 3-depth parallax winter snowfall (far mist, mid crystalline 6-point snowflakes, near fluffy bokeh flakes,
 *   frosted glass corners & snowdrifts settled directly on window crossbars & sill).
 * - 2-depth slanted rain with glass droplets & sliding trickle trails.
 * - Warm volumetric sunlight & floating dust motes.
 */
export const WindowWeatherOverlay: React.FC<WindowWeatherOverlayProps> = React.memo(
  ({
    weather,
    servedToday = 0,
    guestsTarget = 5,
    isLateAfternoon = false,
    isDayComplete = false,
    starfallActive = false,
  }) => {
    const lighting = resolveCafeLightingMood({
      weather,
      servedToday,
      guestsTarget,
      isLateAfternoon,
      isDayComplete,
    });
    const effectivePendantGlow = starfallActive
      ? Math.max(lighting.pendantGlow, 0.9)
      : lighting.pendantGlow;
    const effectiveSconceGlow = starfallActive
      ? Math.max(lighting.sconceGlow, 0.86)
      : lighting.sconceGlow;

    return (
      <div
        data-lighting-mood={lighting.mood}
        data-starfall={starfallActive ? 'true' : 'false'}
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle atmospheric room wash adapting across morning / afternoon / evening / rain / snow */}
        {lighting.roomWashGradient && (
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{ backgroundImage: lighting.roomWashGradient }}
          />
        )}

        {/* Soft cozy vignette framing corners without ever darkening the interior */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            backgroundImage: `radial-gradient(ellipse 76% 84% at 50% 48%, transparent 56%, rgba(88, 48, 22, ${lighting.vignetteOpacity}) 100%)`,
          }}
        />

        {/* Focused 1:1 locked lighting halos, sunbeams & realistic window weather */}
        <svg
          viewBox="0 0 168 93.8"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="ghibli-sunbeam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4BC" stopOpacity={lighting.sunbeamOpacity * 1.15} />
              <stop offset="52%" stopColor="#FFDE82" stopOpacity={lighting.sunbeamOpacity * 0.42} />
              <stop offset="100%" stopColor="#FFF1AD" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="window-sunset-tint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFAD6E" stopOpacity={lighting.windowSunsetOpacity} />
              <stop offset="65%" stopColor="#FFCB82" stopOpacity={lighting.windowSunsetOpacity * 0.65} />
              <stop offset="100%" stopColor="#FFE1A8" stopOpacity={lighting.windowSunsetOpacity * 0.35} />
            </linearGradient>
            <linearGradient id="rain-window-tint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#355B7E" stopOpacity="0.48" />
              <stop offset="58%" stopColor="#5882A8" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#89AEC9" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="snow-window-tint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F7CA8" stopOpacity="0.48" />
              <stop offset="48%" stopColor="#88B4DC" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#DFEFFC" stopOpacity="0.42" />
            </linearGradient>
            <radialGradient id="snow-bokeh-grad" cx="45%" cy="42%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="48%" stopColor="#F2F9FF" stopOpacity="0.74" />
              <stop offset="100%" stopColor="#D6ECFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="window-corner-frost" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.64" />
              <stop offset="55%" stopColor="#E4F3FF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#CFE7FA" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="snow-drift-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#ECF6FF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#B8D6F0" stopOpacity="0.86" />
            </linearGradient>
            <linearGradient id="starfall-sky-tint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26245A" stopOpacity="0.52" />
              <stop offset="18%" stopColor="#2A2760" stopOpacity="0.8" />
              <stop offset="65%" stopColor="#433A7B" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#815E96" stopOpacity="0.48" />
            </linearGradient>
            <linearGradient id="shooting-star-trail" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7D4" stopOpacity="0" />
              <stop offset="65%" stopColor="#FFE699" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.98" />
            </linearGradient>
            <radialGradient id="amber-lamp-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.68" />
              <stop offset="42%" stopColor="#FFCA6A" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sconce-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF2C2" stopOpacity="0.66" />
              <stop offset="48%" stopColor="#FFD07A" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#FFC062" stopOpacity="0" />
            </radialGradient>
            {/* Delicate 6-pointed crystalline winter snowflake template */}
            <g id="snow-crystal-shape" stroke="#FFFFFF" strokeLinecap="round">
              <line x1="0" y1="-1.4" x2="0" y2="1.4" strokeWidth="0.26" />
              <line x1="-1.21" y1="-0.7" x2="1.21" y2="0.7" strokeWidth="0.26" />
              <line x1="-1.21" y1="0.7" x2="1.21" y2="-0.7" strokeWidth="0.26" />
              <circle cx="0" cy="0" r="0.34" fill="#FFFFFF" stroke="none" />
              <circle cx="0" cy="-0.98" r="0.18" fill="#E6F4FF" stroke="none" />
              <circle cx="0" cy="0.98" r="0.18" fill="#E6F4FF" stroke="none" />
              <circle cx="0.85" cy="-0.49" r="0.18" fill="#E6F4FF" stroke="none" />
              <circle cx="-0.85" cy="0.49" r="0.18" fill="#E6F4FF" stroke="none" />
              <circle cx="-0.85" cy="-0.49" r="0.18" fill="#E6F4FF" stroke="none" />
              <circle cx="0.85" cy="0.49" r="0.18" fill="#E6F4FF" stroke="none" />
            </g>
            {/* Exact multi-pane wooden window glass of realistic bg-cafe.webp (1680×938) */}
            <clipPath id="panoramic-window-clip">
              <rect x={WIN_X} y={WIN_Y} width={WIN_W} height={WIN_H} rx="0.6" />
            </clipPath>
          </defs>

          {/* Warm sunset-apricot sky wash inside window panes on late afternoon / evening */}
          {!starfallActive && lighting.windowSunsetOpacity > 0 && (
            <g clipPath="url(#panoramic-window-clip)">
              <rect
                x={WIN_X}
                y={WIN_Y}
                width={WIN_W}
                height={WIN_H}
                fill="url(#window-sunset-tint)"
              />
            </g>
          )}

          {/* Chapter 3: Magical Starfall Twilight Sky, Crescent Moon & Shooting Stars inside window panes */}
          {starfallActive && (
            <g clipPath="url(#panoramic-window-clip)">
              <rect
                x={WIN_X}
                y={WIN_Y}
                width={WIN_W}
                height={WIN_H}
                fill="url(#starfall-sky-tint)"
              />
              <g transform="translate(97.5, 21.8)">
                <path
                  d="M 1.1 -2.8 A 2.9 2.9 0 1 0 1.1 2.8 A 2.2 2.2 0 1 1 1.1 -2.8 Z"
                  fill="#FFF2B8"
                  opacity="0.95"
                />
              </g>
              <g fill="#FFF7D2">
                {STARFALL_STARS.map((st, idx) => (
                  <circle
                    key={idx}
                    cx={st.cx}
                    cy={st.cy}
                    r={st.r}
                    className="animate-twinkle"
                    style={{
                      animationDelay: st.delay,
                      transformOrigin: `${st.cx}px ${st.cy}px`,
                    }}
                  />
                ))}
              </g>
              {SHOOTING_STARS.map((s, idx) => (
                <g
                  key={idx}
                  className="animate-shooting-star"
                  style={{
                    animationDelay: s.delay,
                    animationDuration: s.dur,
                  }}
                >
                  <line
                    x1={s.x1}
                    y1={s.y1}
                    x2={s.x2}
                    y2={s.y2}
                    stroke="url(#shooting-star-trail)"
                    strokeWidth="0.72"
                    strokeLinecap="round"
                  />
                  <circle cx={s.x2} cy={s.y2} r="0.85" fill="#FFFDF4" />
                </g>
              ))}
            </g>
          )}

          {/* Pixel-locked warm glow halos directly over the 3 realistic glass lamps in bg-cafe.webp */}
          <g className="animate-lamp-pulse">
            <circle
              cx="123.8"
              cy="11.6"
              r="16.5"
              fill="url(#amber-lamp-halo)"
              opacity={effectivePendantGlow * 0.94}
            />
            <circle
              cx="132.4"
              cy="24.6"
              r="18.5"
              fill="url(#amber-lamp-halo)"
              opacity={effectivePendantGlow}
            />
            <circle
              cx="44.8"
              cy="21.0"
              r="13.5"
              fill="url(#sconce-halo)"
              opacity={effectiveSconceGlow}
            />
          </g>

          {/* REALISTIC WARM SUNSHINE: volumetric diagonal sunbeams + floating golden dust motes */}
          {weather === 'sunny' && !starfallActive && (
            <g>
              <g className="animate-sun-shimmer">
                <polygon points="64,14 96,14 122,93 80,93" fill="url(#ghibli-sunbeam)" />
                <polygon points="60,22 76,22 96,93 68,93" fill="url(#ghibli-sunbeam)" />
                <polygon points="88,14 106,14 138,93 110,93" fill="url(#ghibli-sunbeam)" opacity="0.52" />
              </g>
              <g fill="#FFF7CC">
                {GOLDEN_MOTES.map((m, idx) => (
                  <circle
                    key={idx}
                    cx={m.cx}
                    cy={m.cy}
                    r={m.r}
                    className="animate-mote"
                    style={{ animationDelay: m.delay, animationDuration: m.dur }}
                  />
                ))}
              </g>
            </g>
          )}

          {/* REALISTIC RAIN: 2-depth slanted rain streaks, glossy glass droplets & slow water trickles */}
          {weather === 'rainy' && (
            <g clipPath="url(#panoramic-window-clip)" data-weather-layer="rainy">
              <rect x={WIN_X} y={WIN_Y} width={WIN_W} height={WIN_H} fill="url(#rain-window-tint)" />
              <g stroke="#CFE6FA" strokeWidth="0.32" strokeLinecap="round" opacity="0.58">
                {FAR_RAIN_STREAKS.map((drop, idx) => (
                  <line
                    key={`far-${idx}`}
                    className="animate-rain"
                    style={{ animationDelay: drop.delay, animationDuration: drop.dur }}
                    x1={drop.x}
                    y1={12}
                    x2={drop.x - 1.6}
                    y2={12 + drop.len}
                  />
                ))}
              </g>
              <g stroke="#EDF7FF" strokeWidth="0.54" strokeLinecap="round" opacity="0.86">
                {NEAR_RAIN_STREAKS.map((drop, idx) => (
                  <line
                    key={`near-${idx}`}
                    className="animate-rain"
                    style={{ animationDelay: drop.delay, animationDuration: drop.dur }}
                    x1={drop.x}
                    y1={11}
                    x2={drop.x - 2.3}
                    y2={11 + drop.len}
                  />
                ))}
              </g>
              {RAIN_TRICKLES.map((tr, idx) => (
                <g
                  key={`trickle-${idx}`}
                  className="animate-rain-trickle"
                  style={{ animationDelay: tr.delay, animationDuration: tr.dur }}
                >
                  <line
                    x1={tr.x}
                    y1={tr.y - 2.8}
                    x2={tr.x}
                    y2={tr.y}
                    stroke="#E8F6FF"
                    strokeWidth="0.36"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                  <ellipse cx={tr.x} cy={tr.y + 0.35} rx="0.46" ry="0.66" fill="#F2FAFF" opacity="0.92" />
                </g>
              ))}
              {GLASS_DROPLETS.map((d, idx) => (
                <g key={`drop-${idx}`}>
                  <ellipse cx={d.cx} cy={d.cy} rx={d.r * 0.85} ry={d.r * 1.1} fill="#D9EEFF" opacity="0.74" />
                  <circle cx={d.cx - d.r * 0.25} cy={d.cy - d.r * 0.3} r={d.r * 0.34} fill="#FFFFFF" opacity="0.96" />
                </g>
              ))}
              <ellipse cx="83.6" cy="67.2" rx="23.5" ry="2.0" fill="#D5EBFF" opacity="0.34" />
            </g>
          )}

          {/* REALISTIC WINTER SNOW: 3-depth parallax snowfall, crystalline flakes, bokeh glow, frost & sill snowdrifts */}
          {weather === 'snowy' && (
            <g clipPath="url(#panoramic-window-clip)" data-weather-layer="snowy">
              <rect x={WIN_X} y={WIN_Y} width={WIN_W} height={WIN_H} fill="url(#snow-window-tint)" />

              {/* Soft frosty ice haze in all 4 glass corners */}
              <circle cx="62.0" cy="15.0" r="8.5" fill="url(#window-corner-frost)" />
              <circle cx="105.2" cy="15.0" r="8.5" fill="url(#window-corner-frost)" />
              <circle cx="62.0" cy="66.0" r="9.2" fill="url(#window-corner-frost)" />
              <circle cx="105.2" cy="66.0" r="9.2" fill="url(#window-corner-frost)" />

              {/* Layer 1: Distant slow fine snowfall for genuine depth */}
              <g fill="#EBF6FF">
                {SNOW_FAR_FLAKES.map((flake, idx) => (
                  <circle
                    key={`far-${idx}`}
                    cx={flake.x}
                    cy={13}
                    r={flake.r}
                    className="animate-snow-far"
                    style={{ animationDelay: flake.delay, animationDuration: flake.dur }}
                  />
                ))}
              </g>

              {/* Layer 2: Mid-ground 6-pointed crystalline snowflakes swaying & rotating gently */}
              {SNOW_MID_CRYSTALS.map((flake, idx) => (
                <g key={`mid-${idx}`} transform={`translate(${flake.x}, 13)`}>
                  <g
                    className="animate-snow-mid"
                    style={{ animationDelay: flake.delay, animationDuration: flake.dur }}
                  >
                    <use
                      href="#snow-crystal-shape"
                      transform={`scale(${flake.scale})`}
                    />
                  </g>
                </g>
              ))}

              {/* Layer 3: Foreground fluffy glowing bokeh snowflakes drifting right past the glass */}
              {SNOW_NEAR_BOKEH.map((flake, idx) => (
                <circle
                  key={`near-${idx}`}
                  cx={flake.x}
                  cy={12}
                  r={flake.r}
                  fill="url(#snow-bokeh-grad)"
                  className="animate-snow-near"
                  style={{ animationDelay: flake.delay, animationDuration: flake.dur }}
                />
              ))}

              {/* Subtle delicate snow dusting settled on the real wooden window crossbars */}
              <path
                d="M60.4 30.1 Q68 29.4 76 29.9 Q84 29.3 92 29.9 Q99 29.4 106.8 30.0 L106.8 30.5 L60.4 30.5 Z"
                fill="#FFFFFF"
                opacity="0.44"
              />
              <path
                d="M60.4 50.6 Q68 49.7 76 50.4 Q84 49.6 92 50.3 Q99 49.7 106.8 50.5 L106.8 51.1 L60.4 51.1 Z"
                fill="#FFFFFF"
                opacity="0.52"
              />

              {/* Sculpted fluffy snowdrifts settled cozily along the real bottom wooden window sill (y=67.4) */}
              <path
                d="M60.2 67.6 L60.2 64.8 Q67.5 62.6 75.5 64.5 Q84.0 62.0 92.6 64.3 Q100.0 62.6 107.0 65.0 L107.0 67.6 Z"
                fill="url(#snow-drift-grad)"
              />
              <path
                d="M60.8 65.8 Q68.5 64.1 76.2 65.5 Q84.2 63.4 93.2 65.3 Q100.4 64.0 106.4 65.7"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.48"
                opacity="0.94"
              />
            </g>
          )}
        </svg>
      </div>
    );
  }
);
