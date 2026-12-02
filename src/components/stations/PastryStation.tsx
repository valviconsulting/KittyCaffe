import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { PIZZA_TOPPINGS, describePreparedPastry } from '../../data/recipes';
import type {
  DonutGlaze,
  PizzaToppingId,
  PreparedPastry,
  UnlockableRecipeId,
  WaffleTopping,
} from '../../types/game';
import { MiniOvenSvg, PastrySvg } from '../svg/PastryVisualSvg';
import { GuidedHintPointer } from '../common/GuidedHintPointer';
import type { GuidedHintState } from '../../utils/guidedHints';
import { sound } from '../../services/sound';

interface PastryStationProps {
  selectedPastry: PreparedPastry | null;
  isOvenWarming: boolean;
  ovenProgress: number;
  unlockedRecipes?: UnlockableRecipeId[];
  guidedHint?: GuidedHintState | null;
  onSelectBase: (type: PreparedPastry['type']) => void;
  onWarmCroissant: () => void;
  onSetDonutGlaze: (glaze: DonutGlaze) => void;
  onToggleDonutSprinkles: () => void;
  onSetWaffleTopping: (topping: WaffleTopping) => void;
  onTogglePizzaTopping: (topping: PizzaToppingId) => void;
  onBakePizza: () => void;
  onClear: () => void;
  onPutOnTray: () => void;
}

export const PastryStation: React.FC<PastryStationProps> = ({
  selectedPastry,
  isOvenWarming,
  ovenProgress,
  unlockedRecipes = [],
  guidedHint = null,
  onSelectBase,
  onWarmCroissant,
  onSetDonutGlaze,
  onToggleDonutSprinkles,
  onSetWaffleTopping,
  onTogglePizzaTopping,
  onBakePizza,
  onClear,
  onPutOnTray,
}) => {
  const hasCarrotCake = unlockedRecipes.includes('carrot_cake');
  const showcaseCards = [
    {
      type: 'croissant' as const,
      title: 'Круасан',
      grad: 'linear-gradient(155deg, #FFF9EB 0%, #F5DCAC 100%)',
      sample: { type: 'croissant', warmed: false } as PreparedPastry,
    },
    {
      type: 'cookie' as const,
      title: 'Печиво',
      grad: 'linear-gradient(155deg, #FBF2E6 0%, #EAD0B0 100%)',
      sample: { type: 'cookie' } as PreparedPastry,
    },
    {
      type: 'donut' as const,
      title: 'Пончик',
      grad: 'linear-gradient(155deg, #FFF3F6 0%, #F6D2DC 100%)',
      sample: {
        type: 'donut',
        glaze: 'none',
        sprinkles: false,
      } as PreparedPastry,
    },
    {
      type: 'waffle' as const,
      title: 'Вафля',
      grad: 'linear-gradient(155deg, #FFF7E4 0%, #F5D49A 100%)',
      sample: { type: 'waffle', topping: 'berry' } as PreparedPastry,
    },
    ...(hasCarrotCake
      ? [
          {
            type: 'carrot_cake' as const,
            title: 'Кекс',
            grad: 'linear-gradient(155deg, #FFF6E8 0%, #F6D5A9 100%)',
            sample: { type: 'carrot_cake' } as PreparedPastry,
          },
        ]
      : []),
    {
      type: 'pizza' as const,
      title: 'Піца',
      grad: 'linear-gradient(155deg, #FFF5E5 0%, #F5CCA0 100%)',
      sample: {
        type: 'pizza',
        toppings: ['cheese', 'tomato', 'basil'],
        baked: true,
      } as PreparedPastry,
    },
  ];
  const pastryAnimKey = !selectedPastry
    ? 'empty'
    : selectedPastry.type === 'pizza'
      ? `pizza-${selectedPastry.toppings.join(',')}-${selectedPastry.baked}`
      : selectedPastry.type === 'waffle'
        ? `waffle-${selectedPastry.topping}`
        : `${selectedPastry.type}-${'warmed' in selectedPastry ? selectedPastry.warmed : ''}-${'glaze' in selectedPastry ? selectedPastry.glaze : ''}-${'sprinkles' in selectedPastry ? selectedPastry.sprinkles : ''}`;

  // Tactile mini-bakery dough rolling state (pure visual/sensory joy — non-breaking)
  const doughTypeKey =
    selectedPastry &&
    (selectedPastry.type === 'pizza' ||
      selectedPastry.type === 'cookie' ||
      selectedPastry.type === 'croissant')
      ? selectedPastry.type
      : null;

  const canRollDough = Boolean(
    doughTypeKey &&
      !isOvenWarming &&
      !(selectedPastry?.type === 'pizza' && selectedPastry.baked) &&
      !(selectedPastry?.type === 'croissant' && selectedPastry.warmed)
  );

  const [rollState, setRollState] = useState<{
    pastryKey: string | null;
    count: number;
    tick: number;
  }>({ pastryKey: null, count: 0, tick: 0 });
  const [isRollingPinActive, setIsRollingPinActive] = useState(false);
  const rollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rollTimerRef.current !== null) {
        window.clearTimeout(rollTimerRef.current);
      }
    };
  }, []);

  const doughRollCount =
    doughTypeKey && rollState.pastryKey === doughTypeKey ? rollState.count : 0;
  const doughFluffy = doughRollCount >= 3;

  const handleRollDough = () => {
    if (!canRollDough || !doughTypeKey) return;
    const nextCount =
      rollState.pastryKey === doughTypeKey
        ? Math.min(3, rollState.count + 1)
        : 1;
    sound.playDoughRoll(nextCount - 1);
    setRollState((prev) => ({
      pastryKey: doughTypeKey,
      count: nextCount,
      tick: prev.tick + 1,
    }));
    setIsRollingPinActive(true);
    if (rollTimerRef.current !== null) {
      window.clearTimeout(rollTimerRef.current);
    }
    rollTimerRef.current = window.setTimeout(() => {
      setIsRollingPinActive(false);
      rollTimerRef.current = null;
    }, 620);
  };

  return (
    <div className="flex h-full min-h-0 flex-col sm:grid sm:grid-cols-12 gap-2 sm:gap-2.5 lg:gap-3">
      {/* Left: Cozy Linen Mat for Pastry Plate (unified plate+napkin composition, zero hanging oval) */}
      <div
        data-station-card="pastry-plate"
        className="barista-linen-mat shrink-0 sm:col-span-4 flex sm:h-full sm:min-h-0 flex-row sm:flex-col justify-between gap-2 rounded-2xl sm:rounded-3xl border-2 border-[#B38391] p-2 sm:p-2.5"
      >
        {/* Tier 1: Top Badge */}
        <div
          data-station-header="pastry-plate"
          className="hidden sm:flex relative z-10 shrink-0 w-full justify-center"
        >
          <span className="rounded-full border border-[#D49FB0] bg-[#FCE9EF] px-2.5 py-0.5 text-[11px] font-bold text-[#82384F]">
            Тарілочка для десерту
          </span>
        </div>

        {/* Tier 2: Harmonious Unified Plate + Napkin + Tactile Rolling Pin Overlay + Label below */}
        <div className="flex shrink-0 sm:flex-1 sm:min-h-0 flex-col items-center justify-center gap-1 overflow-hidden">
          <div
            className={`relative flex shrink-0 items-center justify-center ${
              canRollDough ? 'cursor-pointer' : ''
            }`}
            onClick={canRollDough ? handleRollDough : undefined}
            title={
              canRollDough
                ? 'Натисни, щоб розкачати тісто качалкою!'
                : undefined
            }
          >
            {selectedPastry ? (
              <motion.div
                key={`${pastryAnimKey}-roll-${rollState.tick}`}
                initial={{
                  scale: 0.92,
                  scaleX: rollState.tick > 0 ? 1.12 : 1,
                  scaleY: rollState.tick > 0 ? 0.88 : 1,
                  opacity: 0.75,
                }}
                animate={{ scale: 1, scaleX: 1, scaleY: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                className="relative z-10"
              >
                <PastrySvg
                  pastry={selectedPastry}
                  showPlate={true}
                  className="h-[76px] w-[96px] sm:h-[88px] sm:w-[112px] lg:h-[96px] lg:w-[122px]"
                />
              </motion.div>
            ) : (
              <svg
                viewBox="0 0 150 90"
                className="relative z-10 h-[66px] w-[110px] sm:h-[78px] sm:w-[130px] lg:h-[84px] lg:w-[140px]"
                aria-hidden="true"
              >
                {/* Unified soft lace napkin halo directly around the plate */}
                <ellipse
                  cx="75"
                  cy="54"
                  rx="68"
                  ry="22"
                  fill="#F9E5EC"
                  stroke="#D9A8B8"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                {/* Porcelain plate nested harmoniously inside */}
                <ellipse
                  cx="75"
                  cy="52"
                  rx="56"
                  ry="16"
                  fill="#FFFDF9"
                  stroke="#C7A484"
                  strokeWidth="2.4"
                  strokeDasharray="6 4"
                />
                <ellipse cx="75" cy="51" rx="38" ry="9.5" fill="#F5E8D5" />
              </svg>
            )}

            {/* Animated Wooden Rolling Pin + Flour Puffs when kneading dough */}
            <AnimatePresence>
              {isRollingPinActive && selectedPastry && (
                <motion.div
                  key={`pin-${rollState.tick}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  data-dough-rolling-anim="true"
                  className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                >
                  {/* Soft flour puff clouds */}
                  <motion.span
                    initial={{ opacity: 0.95, scale: 0.4, x: -16, y: 6 }}
                    animate={{ opacity: 0, scale: 1.3, x: -30, y: -16 }}
                    transition={{ duration: 0.55 }}
                    className="absolute text-sm select-none"
                    aria-hidden="true"
                  >
                    ☁️
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0.95, scale: 0.4, x: 16, y: 4 }}
                    animate={{ opacity: 0, scale: 1.25, x: 30, y: -14 }}
                    transition={{ duration: 0.55 }}
                    className="absolute text-sm select-none"
                    aria-hidden="true"
                  >
                    ✨
                  </motion.span>

                  {/* Gliding Wooden Rolling Pin SVG */}
                  <motion.svg
                    viewBox="0 0 120 36"
                    className="h-7 w-24 drop-shadow-[0_3px_4px_rgba(90,54,28,0.35)]"
                    initial={{ y: -12, x: -8, rotate: -14 }}
                    animate={{ y: [ -12, 8, -8, 2 ], x: [ -8, 6, -4, 0 ], rotate: [ -14, -8, -12, -10 ] }}
                    transition={{ duration: 0.52, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >
                    {/* Left handle */}
                    <rect x="4" y="13" width="18" height="10" rx="5" fill="#B77C48" stroke="#5A3E32" strokeWidth="2.2" />
                    {/* Right handle */}
                    <rect x="98" y="13" width="18" height="10" rx="5" fill="#B77C48" stroke="#5A3E32" strokeWidth="2.2" />
                    {/* Rolling pin cylinder */}
                    <rect x="20" y="8" width="80" height="20" rx="8" fill="#E6B87F" stroke="#5A3E32" strokeWidth="2.4" />
                    {/* Warm wood highlight & flour dusting */}
                    <path d="M 28 13 L 92 13" stroke="#FFF4DF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                    <circle cx="48" cy="21" r="2.2" fill="#FFFDF8" opacity="0.85" />
                    <circle cx="64" cy="18" r="2.8" fill="#FFFDF8" opacity="0.8" />
                    <circle cx="76" cy="22" r="1.8" fill="#FFFDF8" opacity="0.75" />
                  </motion.svg>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden sm:flex shrink-0 min-h-[20px] items-center justify-center gap-1">
            {selectedPastry ? (
              <>
                <span className="rounded-full border border-[#D49FB0] bg-[#FFFDF8] px-2.5 py-0.5 text-[11px] font-bold text-[#7A384D] text-center shadow-2xs">
                  {describePreparedPastry(selectedPastry)}
                </span>
                {doughFluffy && (
                  <span
                    data-dough-fluffy-badge="true"
                    className="rounded-full border border-[#D8A85B] bg-[#FFF5D6] px-2 py-0.5 text-[10px] font-bold text-[#7C4C0E]"
                  >
                    ✨ Пишне!
                  </span>
                )}
              </>
            ) : (
              <span className="text-[11px] font-semibold text-[#946876]">
                Обери десерт із вітрини →
              </span>
            )}
          </div>
        </div>

        {/* Tier 3: Actions (+ mobile label) */}
        <div className="flex flex-1 sm:flex-none shrink-0 sm:w-full flex-col justify-center gap-1.5 min-w-0">
          <span className="sm:hidden text-[11px] font-bold text-[#7A384D] truncate">
            {selectedPastry
              ? describePreparedPastry(selectedPastry)
              : 'Обери десерт із вітрини ↓'}
          </span>

          <div className="flex w-full gap-2">
            <button
              type="button"
              onClick={onPutOnTray}
              disabled={!selectedPastry || isOvenWarming}
              className={`relative min-h-[40px] sm:min-h-[36px] flex-1 rounded-2xl border-2 px-2.5 py-1 text-xs font-bold transition-all whitespace-nowrap ${
                selectedPastry && !isOvenWarming
                  ? guidedHint?.highlightPutOnTray
                    ? 'border-[#3E7A56] border-b-4 bg-gradient-to-b from-[#94D3AA] to-[#6CB889] text-[#143D24] guided-hint-glow hover:brightness-105 active:translate-y-[2px] active:border-b-2'
                    : 'border-[#3E7A56] border-b-4 bg-gradient-to-b from-[#94D3AA] to-[#6CB889] text-[#143D24] shadow-[0_4px_14px_rgba(78,150,104,0.38)] hover:brightness-105 active:translate-y-[2px] active:border-b-2'
                  : 'border-[#CBB49B] border-b-[3px] bg-[#ECE0CF] text-[#9E8772] cursor-not-allowed'
              }`}
            >
              {guidedHint?.highlightPutOnTray && selectedPastry && !isOvenWarming && (
                <GuidedHintPointer position="top" compact />
              )}
              ✓ На тацю
            </button>
            <button
              type="button"
              onClick={onClear}
              disabled={!selectedPastry || isOvenWarming}
              className={`min-h-[40px] sm:min-h-[36px] rounded-2xl border-2 px-3 py-1 text-xs font-bold transition-all whitespace-nowrap ${
                selectedPastry && !isOvenWarming
                  ? 'border-[#A85F73] border-b-[3px] bg-gradient-to-b from-[#FCEEF2] to-[#F4D3DD] text-[#83344A] shadow-xs active:translate-y-[2px] active:border-b-2'
                  : 'border-[#D1BFA9] border-b-[3px] bg-[#EFE5D7] text-[#B09B86] cursor-not-allowed'
              }`}
            >
              Очистити
            </button>
          </div>
        </div>
      </div>

      {/* Right: Recessed Wooden Bakery Showcase + Mini-Oven / Glaze Decorator */}
      <div
        data-station-card="pastry-showcase"
        className="barista-tray-recess cozy-scroll flex-1 sm:col-span-8 flex h-full min-h-0 flex-col gap-2 rounded-2xl sm:rounded-3xl border-2 border-[#A67D58] px-2.5 pt-2 pb-2.5 sm:px-3 sm:pt-2.5 sm:pb-3 overflow-y-auto sm:overflow-hidden overflow-x-hidden"
      >
        {/* Strict Header Row — z-10 shrink-0 */}
        <div
          data-station-header="pastry-showcase"
          className="relative z-10 flex shrink-0 items-center justify-between gap-2"
        >
          <h2 className="font-handwriting text-xl sm:text-2xl leading-none font-bold text-[#4F3323]">
            Вітрина випічки і піци:
          </h2>
          {guidedHint?.stationText ? (
            <span className="max-w-[60%] truncate rounded-full border border-[#D99B38] bg-[#FFF1C2] px-2.5 py-0.5 text-[10px] font-bold text-[#613808] shadow-2xs">
              {guidedHint.stationText}
            </span>
          ) : (
            <span className="hidden md:inline rounded-full border border-[#CFA97F] bg-[#FCF2DC] px-2.5 py-0.5 text-[10px] font-bold text-[#7C522B]">
              Свіжа випічка та гаряча піца 🥐🍕
            </span>
          )}
        </div>

        {/* Compact Top Row: 5 (or 6 with Carrot Cake!) Tactile Showcase Cards in 1 clean row on sm+ */}
        <div
          className={`shrink-0 grid gap-1 sm:gap-1.5 ${
            hasCarrotCake
              ? 'grid-cols-3 sm:grid-cols-6'
              : 'grid-cols-3 sm:grid-cols-5'
          }`}
        >
          {showcaseCards.map((card) => {
            const active = selectedPastry?.type === card.type;
            const isHinted = guidedHint?.highlightPastryBase === card.type;
            return (
              <button
                key={card.type}
                type="button"
                data-pastry-base={card.type}
                disabled={isOvenWarming}
                onClick={() => onSelectBase(card.type)}
                className={`barista-tile relative flex flex-col items-center justify-center rounded-2xl px-1 py-1 sm:py-1.5 disabled:opacity-60 ${
                  isHinted
                    ? 'z-10 guided-hint-glow'
                    : active
                      ? 'ring-2 ring-[#C96B84] ring-offset-1 ring-offset-[#F4E6D0]'
                      : ''
                }`}
                style={{
                  backgroundImage: card.grad,
                  borderColor: isHinted
                    ? '#C27D2C'
                    : active
                      ? '#A84E68'
                      : '#7A523B',
                }}
              >
                {isHinted && <GuidedHintPointer position="top-left" compact />}
                <PastrySvg
                  pastry={card.sample}
                  showPlate={false}
                  className="h-8 w-12 sm:h-9 sm:w-14"
                />
                <span className="mt-0.5 text-[10px] sm:text-[11px] font-bold text-[#4D3224] leading-tight text-center truncate max-w-full">
                  {card.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Section: Cozy Prep Alcove (Mini-Oven, Donut Decorator, OR Pizza Station) — flex-1 min-h-0 so bottom border is ALWAYS visible */}
        <div
          data-pastry-alcove="true"
          className="flex flex-1 min-h-[82px] sm:min-h-0 items-center justify-center rounded-2xl border-2 border-dashed border-[#B68D64] bg-[#F2E2C9]/80 px-2.5 sm:px-3 py-1.5 shadow-[inset_0_2px_8px_rgba(90,56,32,0.1)]"
        >
          {!selectedPastry && (
            <p className="text-[11px] sm:text-xs font-semibold text-[#7D583B] text-center">
              {hasCarrotCake
                ? 'Обери Круасан, Печиво, Пончик, Кекс або Міні-піцу угорі, щоб приготувати смаколик!'
                : 'Обери Круасан, Печиво, Пончик або Міні-піцу угорі, щоб приготувати смаколик!'}
            </p>
          )}

          {selectedPastry?.type === 'croissant' && (
            <div className="flex w-full items-center justify-around gap-3">
              <MiniOvenSvg
                isWarming={isOvenWarming}
                isWarmed={selectedPastry.warmed}
                className="h-16 w-22 sm:h-[68px] sm:w-24 shrink-0 drop-shadow-xs"
              />
              <div className="flex flex-1 flex-col items-start gap-1 max-w-[330px] min-w-0">
                <div className="flex w-full items-center justify-between gap-1.5">
                  <span className="font-handwriting text-lg sm:text-xl leading-none font-bold text-[#5A361C] truncate">
                    Міні-пічка для круасанів
                  </span>
                  {!selectedPastry.warmed && !isOvenWarming && (
                    <button
                      type="button"
                      data-dough-roll-btn="true"
                      onClick={handleRollDough}
                      className={`shrink-0 rounded-xl border-2 px-2 py-0.5 text-[10.5px] font-bold transition-all active:scale-95 whitespace-nowrap ${
                        doughFluffy
                          ? 'border-[#6EA881] bg-[#E3F5E9] text-[#1D5A34]'
                          : 'border-[#B6824B] border-b-[3px] bg-gradient-to-b from-[#FFF9EB] to-[#F3DBB3] text-[#5C3718] hover:brightness-105'
                      }`}
                    >
                      {doughFluffy
                        ? '✨ Пишне!'
                        : `🪵 Помісити${doughRollCount > 0 ? ` ${doughRollCount}/3` : ''}`}
                    </button>
                  )}
                </div>
                {selectedPastry.warmed ? (
                  <div className="rounded-xl border-2 border-[#6EA881] bg-[#E2F3E7] px-3 py-1 text-[11px] font-bold text-[#1E5633]">
                    ✨ Дзінь! Круасан рум’яний, теплий і запашний!
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={isOvenWarming}
                      onClick={onWarmCroissant}
                      className={`relative min-h-[34px] w-full rounded-xl border-2 px-3 py-1 text-xs font-bold transition-all ${
                        isOvenWarming
                          ? 'border-[#C9854B] border-b-[3px] bg-[#FBE0BE] text-[#834618]'
                          : guidedHint?.highlightWarmCroissant
                            ? 'border-[#9E5621] border-b-4 bg-gradient-to-b from-[#F4B465] to-[#DF8238] text-white guided-hint-glow hover:brightness-105 active:translate-y-[2px] active:border-b-2'
                            : 'border-[#9E5621] border-b-4 bg-gradient-to-b from-[#F4B465] to-[#DF8238] text-white shadow-[0_4px_12px_rgba(186,104,38,0.34)] hover:brightness-105 active:translate-y-[2px] active:border-b-2'
                      }`}
                    >
                      {guidedHint?.highlightWarmCroissant && !isOvenWarming && (
                        <GuidedHintPointer position="top" compact />
                      )}
                      {isOvenWarming
                        ? '🔥 Підігріваємо в пічці...'
                        : '🔥 Підігріти в пічці (2 сек)'}
                    </button>
                    {isOvenWarming && (
                      <div className="h-2 w-full overflow-hidden rounded-full border border-[#C9A47C] bg-[#FBF1E1]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#EEA257] to-[#DF6E3D] transition-all duration-100"
                          style={{ width: `${ovenProgress}%` }}
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {selectedPastry?.type === 'cookie' && (
            <div className="flex w-full items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl sm:text-3xl shrink-0" aria-hidden="true">
                  🍪
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#4F3323] truncate">
                    Свіженьке печиво з шоколадом!
                  </p>
                  <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#7F5A3E]">
                    {doughFluffy
                      ? '✨ Тісто пухке й запашне — натисни «✓ На тацю»!'
                      : 'Можна розкачати тісто або одразу на тацю!'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-dough-roll-btn="true"
                onClick={handleRollDough}
                className={`shrink-0 min-h-[34px] rounded-xl border-2 px-2.5 py-1 text-[11px] font-bold transition-all active:scale-95 whitespace-nowrap ${
                  doughFluffy
                    ? 'border-[#6EA881] bg-[#E3F5E9] text-[#1D5A34]'
                    : 'border-[#B6824B] border-b-[3px] bg-gradient-to-b from-[#FFF9EB] to-[#F3DBB3] text-[#5C3718] shadow-2xs hover:brightness-105'
                }`}
              >
                {doughFluffy
                  ? '✨ Пишне тісто!'
                  : `🪵 Розкачати${doughRollCount > 0 ? ` ${doughRollCount}/3` : ''}`}
              </button>
            </div>
          )}

          {selectedPastry?.type === 'carrot_cake' && (
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl" aria-hidden="true">
                🥕
              </span>
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#4F3323]">
                  Ароматний морквяний кекс із кремовою шапочкою!
                </p>
                <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#7F5A3E]">
                  Вже прикрашений і готовий — просто натисни «✓ На тацю»!
                </p>
              </div>
            </div>
          )}

          {selectedPastry?.type === 'donut' && (
            <div className="flex w-full flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-handwriting text-lg sm:text-xl leading-none font-bold text-[#7A334A]">
                  🎨 Станція декору пончика:
                </span>
                <span className="hidden sm:inline text-[10px] font-semibold text-[#8F5B6B]">
                  Обери глазур і посипку
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetDonutGlaze('pink')}
                  className={`barista-tile relative flex min-h-[34px] items-center justify-center gap-1 rounded-xl px-1.5 py-1 text-[10.5px] font-bold text-[#73263E] ${
                    guidedHint?.highlightDonutGlaze === 'pink'
                      ? 'z-10 guided-hint-glow'
                      : ''
                  }`}
                  style={{
                    backgroundImage:
                      selectedPastry.glaze === 'pink'
                        ? 'linear-gradient(155deg, #FBD9E3 0%, #F2B5C7 100%)'
                        : 'linear-gradient(155deg, #FFF5F8 0%, #F9DCE5 100%)',
                    borderColor:
                      guidedHint?.highlightDonutGlaze === 'pink'
                        ? '#C27D2C'
                        : selectedPastry.glaze === 'pink'
                          ? '#B34869'
                          : '#B6778B',
                  }}
                >
                  {guidedHint?.highlightDonutGlaze === 'pink' && (
                    <GuidedHintPointer position="top" compact />
                  )}
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#F59DB6] border border-[#9E4563]" />
                  <span>Рожева</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSetDonutGlaze('chocolate')}
                  className={`barista-tile relative flex min-h-[34px] items-center justify-center gap-1 rounded-xl px-1.5 py-1 text-[10.5px] font-bold text-[#482612] ${
                    guidedHint?.highlightDonutGlaze === 'chocolate'
                      ? 'z-10 guided-hint-glow'
                      : ''
                  }`}
                  style={{
                    backgroundImage:
                      selectedPastry.glaze === 'chocolate'
                        ? 'linear-gradient(155deg, #E8CEB8 0%, #CFA889 100%)'
                        : 'linear-gradient(155deg, #FAF0E6 0%, #E7D0BA 100%)',
                    borderColor:
                      guidedHint?.highlightDonutGlaze === 'chocolate'
                        ? '#C27D2C'
                        : selectedPastry.glaze === 'chocolate'
                          ? '#5E331A'
                          : '#8C6347',
                  }}
                >
                  {guidedHint?.highlightDonutGlaze === 'chocolate' && (
                    <GuidedHintPointer position="top" compact />
                  )}
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#6F3D22] border border-[#3E1F0D]" />
                  <span>Шоколадна</span>
                </button>

                <button
                  type="button"
                  data-donut-glaze="caramel"
                  onClick={() => onSetDonutGlaze('caramel')}
                  className={`barista-tile relative flex min-h-[34px] items-center justify-center gap-1 rounded-xl px-1.5 py-1 text-[10.5px] font-bold text-[#61340B] ${
                    guidedHint?.highlightDonutGlaze === 'caramel'
                      ? 'z-10 guided-hint-glow'
                      : ''
                  }`}
                  style={{
                    backgroundImage:
                      selectedPastry.glaze === 'caramel'
                        ? 'linear-gradient(155deg, #FCE3A8 0%, #E8B154 100%)'
                        : 'linear-gradient(155deg, #FFF7E4 0%, #F5D79E 100%)',
                    borderColor:
                      guidedHint?.highlightDonutGlaze === 'caramel'
                        ? '#C27D2C'
                        : selectedPastry.glaze === 'caramel'
                          ? '#995314'
                          : '#B57B36',
                  }}
                >
                  {guidedHint?.highlightDonutGlaze === 'caramel' && (
                    <GuidedHintPointer position="top" compact />
                  )}
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#DF9336] border border-[#8A4A10]" />
                  <span>Карамельна</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleDonutSprinkles}
                  className={`barista-tile relative flex min-h-[34px] items-center justify-center gap-1 rounded-xl px-1.5 py-1 text-[10.5px] font-bold text-[#4D3418] ${
                    guidedHint?.highlightDonutSprinkles
                      ? 'z-10 guided-hint-glow'
                      : ''
                  }`}
                  style={{
                    backgroundImage: selectedPastry.sprinkles
                      ? 'linear-gradient(155deg, #E3F5E8 0%, #BEE5CA 100%)'
                      : 'linear-gradient(155deg, #FFFBEF 0%, #F7E4B2 100%)',
                    borderColor: guidedHint?.highlightDonutSprinkles
                      ? '#C27D2C'
                      : selectedPastry.sprinkles
                        ? '#43825A'
                        : '#A98444',
                  }}
                >
                  {guidedHint?.highlightDonutSprinkles && (
                    <GuidedHintPointer position="top" compact />
                  )}
                  <span aria-hidden="true">✨</span>
                  <span>
                    {selectedPastry.sprinkles ? '✓ Посипка' : 'Посипка'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {selectedPastry?.type === 'waffle' && (
            <div
              data-waffle-station="true"
              className="flex w-full flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-handwriting text-lg sm:text-xl leading-none font-bold text-[#6E3E14]">
                  🧇 Полив для бельгійської вафлі:
                </span>
                <span className="hidden sm:inline text-[10px] font-semibold text-[#8A5D34]">
                  Хрумка й тепленька!
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {(
                  [
                    {
                      id: 'honey',
                      emoji: '🍯',
                      label: 'Мед',
                      bg: 'linear-gradient(155deg, #FFF7DB 0%, #F7D47A 100%)',
                      activeBg: 'linear-gradient(155deg, #FFEAA8 0%, #EBB746 100%)',
                      border: '#B8832A',
                      text: '#5C3806',
                    },
                    {
                      id: 'berry',
                      emoji: '🍓',
                      label: 'Полуниця',
                      bg: 'linear-gradient(155deg, #FFF2F5 0%, #F7C9D6 100%)',
                      activeBg: 'linear-gradient(155deg, #FBD2DE 0%, #EA9AB1 100%)',
                      border: '#B55B75',
                      text: '#6E1E36',
                    },
                    {
                      id: 'chocolate',
                      emoji: '🍫',
                      label: 'Шоколад',
                      bg: 'linear-gradient(155deg, #F8EFE6 0%, #E2C5AA 100%)',
                      activeBg: 'linear-gradient(155deg, #E6C9B0 0%, #C69B78 100%)',
                      border: '#7A4C2C',
                      text: '#45230F',
                    },
                  ] as const
                ).map((item) => {
                  const active = selectedPastry.topping === item.id;
                  const isHinted = guidedHint?.highlightWaffleTopping === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-waffle-topping={item.id}
                      onClick={() => onSetWaffleTopping(item.id)}
                      className={`barista-tile relative flex min-h-[36px] items-center justify-center gap-1 rounded-xl px-1.5 py-1 text-[10.5px] sm:text-[11px] font-bold ${
                        isHinted
                          ? 'z-10 guided-hint-glow'
                          : active
                            ? 'ring-2 ring-[#6CA67C]/80'
                            : ''
                      }`}
                      style={{
                        backgroundImage: active ? item.activeBg : item.bg,
                        borderColor: isHinted ? '#C27D2C' : item.border,
                        color: item.text,
                      }}
                    >
                      {isHinted && <GuidedHintPointer position="top" compact />}
                      <span aria-hidden="true">{item.emoji}</span>
                      <span className="truncate">
                        {active ? `✓ ${item.label}` : item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selectedPastry?.type === 'pizza' && (
            <div
              data-pizza-station="true"
              className="flex w-full flex-col gap-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-handwriting text-lg sm:text-xl leading-none font-bold text-[#6A3516]">
                  🍕 Станція піци:
                </span>

                {selectedPastry.baked ? (
                  <span
                    data-pizza-baked-badge="true"
                    className="rounded-xl border-2 border-[#6EA881] bg-[#E2F3E7] px-2.5 py-0.5 text-[10.5px] sm:text-[11px] font-bold text-[#1E5633]"
                  >
                    ✨ Дзінь! Гаряча й ароматна!
                  </span>
                ) : (
                  <div className="flex items-center gap-1.5">
                    {!isOvenWarming && (
                      <button
                        type="button"
                        data-dough-roll-btn="true"
                        onClick={handleRollDough}
                        className={`min-h-[30px] rounded-xl border-2 px-2 py-0.5 text-[10.5px] font-bold transition-all active:scale-95 whitespace-nowrap ${
                          doughFluffy
                            ? 'border-[#6EA881] bg-[#E3F5E9] text-[#1D5A34]'
                            : 'border-[#B6824B] border-b-[3px] bg-gradient-to-b from-[#FFF9EB] to-[#F3DBB3] text-[#5C3718] hover:brightness-105'
                        }`}
                      >
                        {doughFluffy ? (
                          '✨ Пишне!'
                        ) : (
                          <>
                            <span className="sm:hidden">
                              🪵 Тісто{doughRollCount > 0 ? ` ${doughRollCount}/3` : ''}
                            </span>
                            <span className="hidden sm:inline">
                              🪵 Розкачати{doughRollCount > 0 ? ` ${doughRollCount}/3` : ''}
                            </span>
                          </>
                        )}
                      </button>
                    )}
                    {isOvenWarming && (
                      <div className="h-2 w-16 sm:w-20 overflow-hidden rounded-full border border-[#C9A47C] bg-[#FBF1E1]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#EEA257] to-[#DF6E3D] transition-all duration-100"
                          style={{ width: `${ovenProgress}%` }}
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      data-pizza-bake="true"
                      disabled={isOvenWarming}
                      onClick={onBakePizza}
                      className={`relative min-h-[30px] rounded-xl border-2 px-2.5 py-0.5 text-[11px] font-bold transition-all whitespace-nowrap ${
                        isOvenWarming
                          ? 'border-[#C9854B] border-b-[3px] bg-[#FBE0BE] text-[#834618]'
                          : guidedHint?.highlightBakePizza
                            ? 'border-[#9E5621] border-b-[3px] bg-gradient-to-b from-[#F4B465] to-[#DF8238] text-white guided-hint-glow hover:brightness-105 active:translate-y-[1px]'
                            : 'border-[#9E5621] border-b-[3px] bg-gradient-to-b from-[#F4B465] to-[#DF8238] text-white shadow-xs hover:brightness-105 active:translate-y-[1px]'
                      }`}
                    >
                      {guidedHint?.highlightBakePizza && !isOvenWarming && (
                        <GuidedHintPointer position="top" compact />
                      )}
                      {isOvenWarming
                        ? '🔥 Печеться...'
                        : '🔥 Спекти в пічці (2 сек)'}
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 sm:gap-1.5">
                {PIZZA_TOPPINGS.map((topping) => {
                  const active = selectedPastry.toppings.includes(topping.id);
                  const isHinted = Boolean(
                    guidedHint?.highlightPizzaToppings.includes(topping.id)
                  );
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      data-pizza-topping={topping.id}
                      disabled={isOvenWarming}
                      onClick={() => onTogglePizzaTopping(topping.id)}
                      className={`barista-tile relative flex min-h-[34px] sm:min-h-[42px] flex-row sm:flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] sm:text-[10.5px] font-bold leading-none transition-all disabled:opacity-60 ${
                        isHinted
                          ? 'z-10 guided-hint-glow'
                          : active
                            ? 'ring-2 ring-[#6CA67C]/70'
                            : ''
                      }`}
                      style={{
                        backgroundImage: active
                          ? topping.activeGradient
                          : topping.gradient,
                        borderColor: isHinted
                          ? '#C27D2C'
                          : active
                            ? topping.activeBorder
                            : topping.border,
                        color: topping.textColor,
                      }}
                    >
                      {isHinted && <GuidedHintPointer position="top-left" compact />}
                      <span className="text-xs sm:text-sm leading-none" aria-hidden="true">
                        {topping.emoji}
                      </span>
                      <span className="truncate max-w-full">
                        {active ? `✓ ${topping.shortLabel}` : topping.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
