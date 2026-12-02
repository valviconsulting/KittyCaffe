import React from 'react';

interface GuidedHintPointerProps {
  /** Where the pointer badge sits relative to its positioned parent button */
  position?: 'top' | 'top-left' | 'top-right';
  /** Compact mode for dense 4×2 / 6-col ingredient grids */
  compact?: boolean;
  /** Optional short label inside the badge, e.g. '×2' or 'СЮДИ!' */
  label?: string;
  /** Hides text label on narrow phones (<640px) so edge tabs never clip past x < 0 */
  hideLabelOnMobile?: boolean;
}

/**
 * Unmissable, joyful animated golden pointer for 5–6-year-old players.
 * Pure CSS GPU-composited bounce + soft glow ring so kids spot the next tap immediately.
 */
export const GuidedHintPointer: React.FC<GuidedHintPointerProps> = ({
  position = 'top',
  compact = false,
  label,
  hideLabelOnMobile = false,
}) => {
  const posClass =
    position === 'top-left'
      ? compact
        ? 'top-0.5 left-0.5 sm:top-1 sm:left-1'
        : '-top-3 -left-2'
      : position === 'top-right'
        ? compact
          ? 'top-0.5 right-0.5 sm:top-1 sm:right-1'
          : '-top-3 -right-2'
        : compact
          ? '-top-2.5 left-1/2 -translate-x-1/2'
          : '-top-4 sm:-top-5 left-1/2 -translate-x-1/2';

  return (
    <span
      data-guided-pointer="true"
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 inline-flex items-center justify-center gap-0.5 rounded-full border-2 border-[#B86812] bg-gradient-to-b from-[#FFF6BF] via-[#FFD764] to-[#F3AE2B] font-bold text-[#4F2502] shadow-[0_4px_12px_rgba(218,132,18,0.62)] animate-hint-bob whitespace-nowrap ${posClass} ${
        compact
          ? 'min-h-[24px] min-w-[24px] sm:min-h-[28px] sm:min-w-[28px] px-1 text-sm sm:text-base'
          : 'min-h-[26px] min-w-[26px] sm:min-h-[32px] sm:min-w-[32px] px-1.5 sm:px-2.5 text-sm sm:text-lg'
      }`}
    >
      <span className="leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
        👇
      </span>
      {label && (
        <span
          className={`${hideLabelOnMobile ? 'hidden sm:inline' : 'inline'} text-[9.5px] sm:text-[11px] font-extrabold leading-none tracking-tight`}
        >
          {label}
        </span>
      )}
    </span>
  );
};
