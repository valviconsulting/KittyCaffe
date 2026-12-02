import React, { useId } from 'react';
import type { CustomFriendProfile, GuestEmotion } from '../../types/game';

interface CustomFriendAvatarSvgProps {
  profile: CustomFriendProfile;
  emotion?: GuestEmotion;
  className?: string;
}

const INK = '#5A3E32';

/**
 * Painterly storybook character portrait renderer for «Створи свого друга» (Wave 4).
 * Supports 6 adorable species, 8 cozy palettes, 6 accessories, and all 4 guest emotions!
 */
export const CustomFriendAvatarSvg: React.FC<CustomFriendAvatarSvgProps> = ({
  profile,
  emotion = 'waiting',
  className = 'h-full w-full',
}) => {
  const uid = useId().replace(/:/g, '');
  const { species, furColor, earAccentColor, accessory } = profile;
  const isHappy = emotion === 'happy';
  const isSurprised = emotion === 'surprised' || emotion === 'no_coffee';

  return (
    <svg
      viewBox="0 0 220 250"
      className={className}
      aria-label={`Створений друг ${profile.name}`}
    >
      <defs>
        <radialGradient id={`cf-fur-${uid}`} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="65%" stopColor={furColor} stopOpacity="0" />
          <stop offset="100%" stopColor="#4A2710" stopOpacity="0.16" />
        </radialGradient>
        <linearGradient id={`cf-apron-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8EC" />
          <stop offset="100%" stopColor="#EBD6BE" />
        </linearGradient>
      </defs>

      {/* Cozy rounded shoulders & sweater/bib */}
      <path
        d="M46 244 C46 196 72 174 110 174 C148 174 174 196 174 244 Z"
        fill={furColor}
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <path
        d="M46 244 C46 196 72 174 110 174 C148 174 174 196 174 244 Z"
        fill={`url(#cf-fur-${uid})`}
      />
      {/* Soft cream belly / cozy café sweater */}
      <ellipse
        cx="110"
        cy="220"
        rx="40"
        ry="32"
        fill={`url(#cf-apron-${uid})`}
        stroke="#BFA388"
        strokeWidth="2"
      />

      {/* SPECIES-SPECIFIC EARS (behind head) */}
      {species === 'bunny' && (
        <g>
          <ellipse cx="78" cy="56" rx="18" ry="44" transform="rotate(-10 78 56)" fill={furColor} stroke={INK} strokeWidth="3.2" />
          <ellipse cx="78" cy="58" rx="9" ry="30" transform="rotate(-10 78 58)" fill={earAccentColor} />
          <ellipse cx="142" cy="56" rx="18" ry="44" transform="rotate(10 142 56)" fill={furColor} stroke={INK} strokeWidth="3.2" />
          <ellipse cx="142" cy="58" rx="9" ry="30" transform="rotate(10 142 58)" fill={earAccentColor} />
        </g>
      )}
      {species === 'kitty' && (
        <g>
          <path d="M58 112 L54 54 L94 84 Z" fill={furColor} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M64 102 L62 66 L86 86 Z" fill={earAccentColor} />
          <path d="M162 112 L166 54 L126 84 Z" fill={furColor} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M156 102 L158 66 L134 86 Z" fill={earAccentColor} />
        </g>
      )}
      {species === 'fox' && (
        <g>
          <path d="M54 116 L44 44 L98 84 Z" fill={furColor} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M59 102 L53 60 L88 86 Z" fill={earAccentColor} />
          <path d="M166 116 L176 44 L122 84 Z" fill={furColor} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M161 102 L167 60 L132 86 Z" fill={earAccentColor} />
        </g>
      )}
      {species === 'bear' && (
        <g>
          <circle cx="64" cy="84" r="22" fill={furColor} stroke={INK} strokeWidth="3.2" />
          <circle cx="64" cy="84" r="12" fill={earAccentColor} />
          <circle cx="156" cy="84" r="22" fill={furColor} stroke={INK} strokeWidth="3.2" />
          <circle cx="156" cy="84" r="12" fill={earAccentColor} />
        </g>
      )}
      {species === 'panda' && (
        <g>
          <circle cx="64" cy="84" r="22" fill="#46352C" stroke={INK} strokeWidth="3.2" />
          <circle cx="156" cy="84" r="22" fill="#46352C" stroke={INK} strokeWidth="3.2" />
        </g>
      )}
      {species === 'puppy' && (
        <g>
          <ellipse cx="48" cy="134" rx="19" ry="38" transform="rotate(14 48 134)" fill={furColor} stroke={INK} strokeWidth="3.2" />
          <ellipse cx="172" cy="134" rx="19" ry="38" transform="rotate(-14 172 134)" fill={furColor} stroke={INK} strokeWidth="3.2" />
        </g>
      )}

      {/* Main Round Fluffy Head */}
      <ellipse
        cx="110"
        cy="132"
        rx="62"
        ry="54"
        fill={species === 'panda' ? '#FFFDF8' : furColor}
        stroke={INK}
        strokeWidth="3.4"
      />
      <ellipse cx="110" cy="132" rx="62" ry="54" fill={`url(#cf-fur-${uid})`} />

      {/* Fox cream cheek puffs / Panda dark eye patches */}
      {species === 'fox' && (
        <>
          <ellipse cx="70" cy="152" rx="22" ry="15" fill="#FFF8EE" opacity="0.92" />
          <ellipse cx="150" cy="152" rx="22" ry="15" fill="#FFF8EE" opacity="0.92" />
        </>
      )}
      {species === 'panda' && (
        <>
          <ellipse cx="86" cy="128" rx="17" ry="14" transform="rotate(-16 86 128)" fill="#4A3830" />
          <ellipse cx="134" cy="128" rx="17" ry="14" transform="rotate(16 134 128)" fill="#4A3830" />
        </>
      )}

      {/* Soft Cream Muzzle */}
      <ellipse cx="110" cy="151" rx="26" ry="18" fill="#FFF9F0" opacity="0.95" />

      {/* Rosy Warm Cheeks */}
      <ellipse cx="71" cy="147" rx="11" ry="6.5" fill="#F49CB5" opacity="0.58" />
      <ellipse cx="149" cy="147" rx="11" ry="6.5" fill="#F49CB5" opacity="0.58" />

      {/* Expressive Eyes */}
      {isHappy ? (
        <g fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round">
          <path d="M76 128 Q86 116 96 128" />
          <path d="M124 128 Q134 116 144 128" />
        </g>
      ) : (
        <g>
          <circle cx="86" cy="126" r={isSurprised ? 9.5 : 8.2} fill={INK} />
          <circle cx="83" cy="123" r="3" fill="#FFFFFF" />
          <circle cx="89" cy="129" r="1.4" fill="#FFFFFF" />
          <circle cx="134" cy="126" r={isSurprised ? 9.5 : 8.2} fill={INK} />
          <circle cx="131" cy="123" r="3" fill="#FFFFFF" />
          <circle cx="137" cy="129" r="1.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Cute Nose & Warm Smile */}
      <ellipse cx="110" cy="143" rx="6.5" ry="4.6" fill={species === 'bear' || species === 'puppy' || species === 'panda' ? '#5A3E32' : '#E87E98'} />
      {isHappy ? (
        <path
          d="M99 152 Q110 165 121 152 Z"
          fill="#E87A92"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      ) : isSurprised ? (
        <circle cx="110" cy="156" r="5" fill="#E87A92" stroke={INK} strokeWidth="2.4" />
      ) : (
        <path
          d="M98 152 Q104 159 110 153 Q116 159 122 152"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      {/* Cute whiskers for kitty/bunny/fox */}
      {(species === 'kitty' || species === 'bunny' || species === 'fox') && (
        <g stroke="#8A6954" strokeWidth="1.6" strokeLinecap="round" opacity="0.62">
          <line x1="56" y1="142" x2="78" y2="145" />
          <line x1="54" y1="150" x2="77" y2="150" />
          <line x1="164" y1="142" x2="142" y2="145" />
          <line x1="166" y1="150" x2="143" y2="150" />
        </g>
      )}

      {/* CUSTOM ACCESSORY OVERLAYS */}
      {accessory === 'bow' && (
        <g transform="translate(110, 82)">
          <path d="M-28 -12 C-34 -2 -34 8 -26 14 L-4 4 L-4 -4 Z" fill="#F27FA2" stroke={INK} strokeWidth="2.4" />
          <path d="M28 -12 C34 -2 34 8 26 14 L4 4 L4 -4 Z" fill="#F27FA2" stroke={INK} strokeWidth="2.4" />
          <circle cx="0" cy="1" r="8" fill="#E05C84" stroke={INK} strokeWidth="2.4" />
        </g>
      )}

      {accessory === 'hat' && (
        <g transform="translate(110, 76)">
          <ellipse cx="0" cy="8" rx="54" ry="13" fill="#EBBF6A" stroke={INK} strokeWidth="2.6" />
          <path d="M-30 4 C-28 -26 -14 -36 0 -36 C14 -36 28 -26 30 4 Z" fill="#F6D58B" stroke={INK} strokeWidth="2.6" />
          <path d="M-30 -2 Q0 6 30 -2 L30 5 Q0 13 -30 5 Z" fill="#EA85A2" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {accessory === 'crown' && (
        <g transform="translate(110, 76)">
          <path
            d="M-30 8 L-34 -22 L-13 -4 L0 -32 L13 -4 L34 -22 L30 8 Q0 14 -30 8 Z"
            fill="#F6C84C"
            stroke={INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-2" r="5" fill="#E3597E" stroke={INK} strokeWidth="1.6" />
        </g>
      )}

      {accessory === 'glasses' && (
        <g transform="translate(110, 126)">
          <circle cx="-24" cy="0" r="16" fill="#FFFFFF" fillOpacity="0.28" stroke="#8C5332" strokeWidth="3.2" />
          <circle cx="24" cy="0" r="16" fill="#FFFFFF" fillOpacity="0.28" stroke="#8C5332" strokeWidth="3.2" />
          <path d="M-8 0 Q0 -4 8 0" fill="none" stroke="#8C5332" strokeWidth="3.2" />
        </g>
      )}

      {accessory === 'scarf' && (
        <g transform="translate(110, 184)">
          <path d="M-48 -6 Q0 14 48 -6 Q52 8 44 16 Q0 32 -44 16 Q-52 8 -48 -6 Z" fill="#89C49B" stroke={INK} strokeWidth="2.6" />
          <rect x="18" y="8" width="18" height="36" rx="6" fill="#77B48A" stroke={INK} strokeWidth="2.4" />
          <line x1="20" y1="22" x2="34" y2="22" stroke="#FFF6E4" strokeWidth="4" />
          <line x1="20" y1="32" x2="34" y2="32" stroke="#F4B4C6" strokeWidth="4" />
        </g>
      )}

      {/* Cute little front paws resting near counter */}
      <ellipse cx="74" cy="236" rx="16" ry="11" fill={furColor} stroke={INK} strokeWidth="2.8" />
      <ellipse cx="146" cy="236" rx="16" ry="11" fill={furColor} stroke={INK} strokeWidth="2.8" />
    </svg>
  );
};
