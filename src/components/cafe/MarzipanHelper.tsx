import { AnimatePresence, motion } from 'framer-motion';
import React, { useId } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import type {
  MarzipanEquipped,
  MarzipanPose,
  WeatherType,
} from '../../types/game';
import { getMarzipanPurrPhrase } from '../../utils/atmosphere';
import { AssetIllustration } from '../common/AssetIllustration';
import { MarzipanAccessoriesOverlaySvg } from '../svg/MarzipanAccessoriesSvg';
import { MarzipanCatSvg } from '../svg/MarzipanCatSvg';

interface MarzipanHelperProps {
  pose?: MarzipanPose;
  isPurring: boolean;
  petsCount?: number;
  guestHappy?: boolean;
  weather?: WeatherType;
  isWarmLampMode?: boolean;
  musicBoxActive?: boolean;
  counterBubble?: string | null;
  sunbeamAvailable?: boolean;
  sunbeamJustCaught?: boolean;
  equippedAccessories?: MarzipanEquipped;
  /** Larger scale on portrait mobile when workbench is collapsed */
  largeMobile?: boolean;
  /** Larger cozy presence on desktop when workbench is collapsed */
  largeDesktop?: boolean;
  onPet: () => void;
  onOpenCare?: () => void;
  onCatchSunbeam?: () => void;
}

const EMPTY_EQUIPPED: MarzipanEquipped = {
  head: null,
  eyes: null,
  neck: null,
};

export const MarzipanHelper: React.FC<MarzipanHelperProps> = ({
  pose = 'awake',
  isPurring,
  petsCount = 0,
  guestHappy = false,
  weather = 'sunny',
  isWarmLampMode = false,
  musicBoxActive = false,
  counterBubble = null,
  sunbeamAvailable = false,
  sunbeamJustCaught = false,
  equippedAccessories = EMPTY_EQUIPPED,
  largeMobile = false,
  largeDesktop = false,
  onPet,
  onOpenCare,
  onCatchSunbeam,
}) => {
  const uid = useId().replace(/:/g, '');
  const purrPhrase = getMarzipanPurrPhrase(petsCount);
  const isCozyIndoorWeather = weather !== 'sunny' || isWarmLampMode;
  const poseSrc = CAFE_ASSETS.marzipanPoses[pose] ?? CAFE_ASSETS.marzipan;

  const activeMotionClass =
    isPurring || guestHappy || sunbeamJustCaught
      ? 'animate-marzipan-stretch'
      : pose === 'wave'
        ? 'animate-marzipan-wave'
        : musicBoxActive && pose !== 'sleeping'
          ? 'animate-marzipan-sway'
          : 'animate-marzipan-breathe';

  const activeSpeechLabel = isPurring ? purrPhrase : counterBubble;

  return (
    <div
      data-marzipan-pose={pose}
      className="relative flex flex-col items-center"
    >
      {/* Interactive Dancing Golden Sunbeam / Butterfly Mini-Event (+1 fish!) */}
      <AnimatePresence>
        {sunbeamAvailable && pose !== 'sleeping' && onCatchSunbeam && (
          <motion.button
            key="counter-sunbeam"
            type="button"
            data-marzipan-sunbeam="true"
            initial={{ opacity: 0, scale: 0.4, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.5, y: -14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              onCatchSunbeam();
            }}
            title="Спіймай сонячного метелика разом із Марципаном (+1 🐟)!"
            aria-label="Спіймати золотого промінчика-метелика (+1 монетка-рибка)"
            className="animate-sunbeam-flutter absolute -top-9 sm:-top-11 -right-2 sm:-right-3 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-[#E5A938] bg-gradient-to-br from-[#FFF9D6] via-[#FFE791] to-[#F7C652] text-base sm:text-lg shadow-[0_0_16px_rgba(245,190,65,0.85)] cursor-pointer"
          >
            <span aria-hidden="true">🦋</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating +1 fish coin burst right after catching the sunbeam */}
      <AnimatePresence>
        {sunbeamJustCaught && (
          <motion.div
            key="sunbeam-coin-pop"
            initial={{ opacity: 0, y: 8, scale: 0.7 }}
            animate={{ opacity: 1, y: -24, scale: 1.12 }}
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-10 right-0 z-30 rounded-full border-2 border-[#D99B2B] bg-[#FFF4C2] px-2 py-0.5 text-xs font-extrabold text-[#6E4008] shadow-md whitespace-nowrap"
          >
            +1 🐟 ✨
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onPet}
        onDoubleClick={(e) => {
          if (!onOpenCare) return;
          e.stopPropagation();
          onOpenCare();
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        title="Погладити кота-помічника Марципана (подвійний клік — Затишний куточок!)"
        aria-label="Кіт-помічник Марципан. Натисни, щоб погладити, або відкрий кнопку «Гратися»!"
        className="group relative flex min-h-[44px] min-w-[44px] flex-col items-center focus:outline-none"
      >
        {/* Floating Purr Phrase OR Lively Context Speech/Thought Bubble */}
        <AnimatePresence mode="wait">
          {activeSpeechLabel && (
            <motion.div
              key={`${isPurring ? `purr-${petsCount}` : `bubble-${activeSpeechLabel}`}`}
              initial={{ opacity: 0, y: 6, scale: 0.84 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.88 }}
              transition={{ duration: 0.24 }}
              className="pointer-events-none absolute -top-11 sm:-top-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
            >
              <span
                data-marzipan-bubble="true"
                className={`font-handwriting rounded-full border-2 px-2.5 py-0.5 text-xs sm:text-sm font-bold shadow-sm whitespace-nowrap ${
                  isPurring
                    ? 'border-[#E9A8BA] bg-[#FDF1F5] text-[#9C425E]'
                    : pose === 'oops'
                      ? 'border-[#DF9B80] bg-[#FFF3EB] text-[#843B1F]'
                      : 'border-[#E2BA74] bg-[#FFFBF0] text-[#643F1B]'
                }`}
              >
                {activeSpeechLabel}
              </span>
              {isPurring && (
                <div className="relative h-6 w-14">
                  {[
                    { left: '15%', delay: 0, size: 12 },
                    { left: '48%', delay: 0.16, size: 14 },
                    { left: '76%', delay: 0.3, size: 11 },
                  ].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 8, scale: 0.5 }}
                      animate={{ opacity: [0, 1, 0], y: -24, scale: 1.05 }}
                      transition={{ duration: 1.25, delay: h.delay, ease: 'easeOut' }}
                      style={{ left: h.left, fontSize: h.size }}
                      className="absolute bottom-0 text-[#E97A98]"
                    >
                      ♥
                    </motion.span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Warm musical notes when Music Box is playing while Marzipan is awake */}
        {musicBoxActive && pose !== 'sleeping' && !isPurring && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-0 z-20 flex items-center gap-0.5 text-xs font-bold text-[#9A5AA6]"
          >
            <span className="animate-zzz-1 inline-block">♪</span>
            <span className="animate-zzz-2 inline-block">♫</span>
          </div>
        )}

        {/* Sleepy floating zZz ONLY when Marzipan is actually napping (`pose === 'sleeping'`) */}
        {pose === 'sleeping' && !isPurring && (
          <div
            data-marzipan-zzz="true"
            className="pointer-events-none absolute -top-2 right-0 sm:right-1 z-20 font-handwriting font-bold text-[#7A563E]"
          >
            <span className="animate-zzz-1 inline-block text-xs sm:text-sm">z</span>
            <span className="animate-zzz-2 inline-block text-sm sm:text-lg ml-0.5">Z</span>
          </div>
        )}

        {/* Cozy Quilted Sage-Linen Cushion Bed nestled beneath Marzipan on the counter */}
        <svg
          viewBox="0 0 180 56"
          className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-[5] w-[116%] h-auto"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`mz-pill-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isCozyIndoorWeather ? '#DCEADB' : '#D7E8D8'} />
              <stop offset="55%" stopColor="#B3CFB8" />
              <stop offset="100%" stopColor="#89AE92" />
            </linearGradient>
            <linearGradient id={`mz-trim-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F4C7D2" />
              <stop offset="50%" stopColor="#FCE7EC" />
              <stop offset="100%" stopColor="#E4AEBD" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="45" rx="82" ry="9" fill="#4A2710" opacity="0.34" />
          {isCozyIndoorWeather && (
            <ellipse cx="90" cy="30" rx="78" ry="18" fill="#FFD98E" opacity="0.18" />
          )}
          <path
            d="M14 33 C12 20 34 12 90 12 C146 12 168 20 166 33 C165 44 140 48 90 48 C40 48 15 44 14 33 Z"
            fill={`url(#mz-pill-${uid})`}
            stroke="#6C5340"
            strokeWidth="2.2"
          />
          <path
            d="M19 31 C28 38 56 41 90 41 C124 41 152 38 161 31"
            fill="none"
            stroke={`url(#mz-trim-${uid})`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M24 31 C34 37 59 40 90 40 C121 40 146 37 156 31"
            fill="none"
            stroke="#8B6854"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          <ellipse cx="14" cy="34" rx="5.5" ry="4" fill="#F2B8C7" stroke="#6C5340" strokeWidth="1.5" />
          <ellipse cx="166" cy="34" rx="5.5" ry="4" fill="#F2B8C7" stroke="#6C5340" strokeWidth="1.5" />
          <ellipse cx="90" cy="27" rx="58" ry="11" fill="#6D8E75" opacity="0.38" />
        </svg>

        {/* Lively Pose Sprite + Pose-Aware Wardrobe Overlay locked in aspect-[8/7] */}
        <div
          key={isPurring ? `stretch-${petsCount}` : `pose-${pose}`}
          style={{ transformOrigin: 'bottom center' }}
          className={`relative z-10 aspect-[8/7] ${
            largeMobile
              ? 'h-[84px] [@media(min-height:760px)]:h-[96px]'
              : 'h-[64px]'
          } ${
            largeDesktop
              ? 'sm:h-[98px] md:h-[116px] lg:h-[142px] xl:h-[162px]'
              : 'sm:h-[84px] md:h-[98px] lg:h-[118px] xl:h-[134px]'
          } transition-[height] duration-200 ${activeMotionClass}`}
        >
          <AssetIllustration
            src={poseSrc}
            alt={`Кіт-помічник Марципан (${pose})`}
            className="h-full w-full sm:drop-shadow-[0_6px_9px_rgba(92,48,18,0.34)]"
            imgClassName="h-full w-full object-fill sm:saturate-[1.03] sm:contrast-[1.01]"
            fallback={
              <MarzipanCatSvg
                isPurring={isPurring || pose === 'happy'}
                className="h-full w-full"
              />
            }
          />
          <MarzipanAccessoriesOverlaySvg
            equipped={equippedAccessories}
            pose={pose}
          />
        </div>
      </motion.button>

      {/* Kid-Friendly Counter Bar: Pet Nameplate + Prominent «🐾 Гратися» Cozy Room Button */}
      <div className="relative z-20 -mt-1 flex items-center gap-1">
        <button
          type="button"
          onClick={onPet}
          className="rounded-full border border-[#D4AD84] bg-[#FCF7EC]/95 px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10.5px] font-bold text-[#6E4A34] shadow-xs hover:border-[#E59FB3] hover:bg-[#FDF0F4] transition-colors whitespace-nowrap"
        >
          Марципан
        </button>
        {onOpenCare && (
          <motion.button
            type="button"
            data-marzipan-care-open="true"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.92 }}
            onClick={onOpenCare}
            title="Відкрити Затишний куточок Марципана: 3 ігри, смаколики та подарунки!"
            aria-label="Гратися з Марципаном у Затишному куточку"
            className="relative inline-flex min-h-[26px] sm:min-h-[28px] items-center gap-1 rounded-full border-2 border-[#D47A98] border-b-[3px] bg-gradient-to-b from-[#FFF3F7] to-[#FAD7E3] px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10.5px] font-extrabold text-[#7D2443] shadow-xs hover:brightness-103 whitespace-nowrap after:content-[''] after:absolute after:-inset-1.5"
          >
            <span aria-hidden="true">🧶</span>
            <span className="sm:hidden">Гра</span>
            <span className="hidden sm:inline">Гратися</span>
          </motion.button>
        )}
      </div>
    </div>
  );
};
