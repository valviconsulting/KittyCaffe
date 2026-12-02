import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useId, useRef, useState } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import { sound } from '../../services/sound';
import type {
  GardenGrowthStage,
  GardenPlantId,
  WindowsillGardenState,
} from '../../types/game';
import {
  FRESH_HARVEST_SERVE_BONUS,
  GARDEN_HARVEST_COINS,
  GARDEN_PLANTS,
  GARDEN_PLANT_ORDER,
  GARDEN_STAGE_LABELS,
} from '../../utils/garden';
import { AssetIllustration } from '../common/AssetIllustration';

interface WindowsillGardenModalProps {
  isOpen: boolean;
  garden: WindowsillGardenState;
  onWaterPlant: (plantId: GardenPlantId) => { grew: boolean; nowRipe: boolean };
  onHarvestPlant: (plantId: GardenPlantId) => {
    harvested: boolean;
    coinsEarned: number;
  };
  onClose: () => void;
}

const PlantPotSvg: React.FC<{
  plantId: GardenPlantId;
  stage: GardenGrowthStage;
  isWatering: boolean;
}> = ({ plantId, stage, isWatering }) => {
  const uid = useId().replace(/:/g, '');
  const meta = GARDEN_PLANTS[plantId];

  return (
    <svg
      viewBox="0 0 110 118"
      className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-[0_6px_8px_rgba(68,36,16,0.36)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`gp-pot-${uid}`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#F0AE84" />
          <stop offset="52%" stopColor={meta.potTint} />
          <stop offset="100%" stopColor={meta.potBorder} />
        </linearGradient>
      </defs>

      {/* Watering droplets when freshly watered */}
      {isWatering && (
        <g fill="#5EB7E8">
          <ellipse cx="42" cy="20" rx="2.6" ry="4.8" className="animate-rain" />
          <ellipse cx="55" cy="14" rx="2.9" ry="5.2" className="animate-rain" />
          <ellipse cx="68" cy="22" rx="2.6" ry="4.8" className="animate-rain" />
        </g>
      )}

      {/* Soft sunlight aura when ripe! */}
      {stage >= 3 && (
        <circle cx="55" cy="46" r="34" fill="#FFE88A" opacity="0.42" className="animate-twinkle" />
      )}

      {/* Plant Growth Stage 0: Seed mound */}
      {stage === 0 && (
        <g>
          <ellipse cx="55" cy="70" rx="14" ry="5" fill="#7D5031" />
          <ellipse cx="55" cy="68" rx="4.5" ry="3" fill="#E9C88F" stroke="#7A522A" strokeWidth="1.2" />
        </g>
      )}

      {/* Stage 1+: Baby sprout */}
      {stage >= 1 && (
        <g>
          <path
            d={stage === 1 ? 'M55 72 Q54 58 55 50' : 'M55 72 Q53 50 55 34'}
            fill="none"
            stroke="#3C844E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <ellipse
            cx="45"
            cy={stage === 1 ? 54 : 52}
            rx="10"
            ry="5.5"
            transform={`rotate(-26 45 ${stage === 1 ? 54 : 52})`}
            fill={meta.leafColor}
            stroke="#296038"
            strokeWidth="1.4"
          />
          <ellipse
            cx="65"
            cy={stage === 1 ? 54 : 52}
            rx="10"
            ry="5.5"
            transform={`rotate(26 65 ${stage === 1 ? 54 : 52})`}
            fill={meta.leafColor}
            stroke="#296038"
            strokeWidth="1.4"
          />
        </g>
      )}

      {/* Stage 2+: Bushy stems + buds */}
      {stage >= 2 && (
        <g>
          <path d="M55 62 Q40 48 36 38 M55 62 Q70 48 74 38" fill="none" stroke="#3C844E" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="38" cy="42" rx="9" ry="5" transform="rotate(-32 38 42)" fill="#62BC7D" stroke="#296038" strokeWidth="1.3" />
          <ellipse cx="72" cy="42" rx="9" ry="5" transform="rotate(32 72 42)" fill="#62BC7D" stroke="#296038" strokeWidth="1.3" />
          <ellipse cx="55" cy="36" rx="8" ry="5" fill="#71CA8B" stroke="#296038" strokeWidth="1.3" />
          {stage === 2 && (
            <>
              <circle cx="43" cy="34" r="4" fill={meta.bloomColor} stroke="#634333" strokeWidth="1.1" opacity="0.88" />
              <circle cx="67" cy="34" r="4" fill={meta.bloomColor} stroke="#634333" strokeWidth="1.1" opacity="0.88" />
            </>
          )}
        </g>
      )}

      {/* Stage 3: Lush Ripe Harvest! */}
      {stage >= 3 && (
        <g>
          {plantId === 'strawberry' && (
            <>
              {[
                { x: 38, y: 36 },
                { x: 55, y: 26 },
                { x: 72, y: 37 },
              ].map((b, i) => (
                <g key={i} transform={`translate(${b.x}, ${b.y})`}>
                  <path d="M-6 -3 Q0 -8 6 -3 Q5 8 0 10 Q-5 8 -6 -3 Z" fill="#E84468" stroke="#8C1E38" strokeWidth="1.4" />
                  <circle cx="-1.5" cy="1" r="0.85" fill="#FFE6B8" />
                  <circle cx="2" cy="3" r="0.85" fill="#FFE6B8" />
                  <path d="M-5 -4 L0 -7 L5 -4" fill="#4BA86A" stroke="#286B3E" strokeWidth="1.2" />
                </g>
              ))}
            </>
          )}
          {plantId === 'chamomile' && (
            <>
              {[
                { x: 37, y: 34, s: 0.9 },
                { x: 55, y: 23, s: 1.05 },
                { x: 73, y: 35, s: 0.9 },
              ].map((fl, i) => (
                <g key={i} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}>
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <circle key={deg} cx="0" cy="-6.5" r="4" transform={`rotate(${deg})`} fill="#FFFDF8" stroke="#8A6C56" strokeWidth="0.9" />
                  ))}
                  <circle cx="0" cy="0" r="4.5" fill="#F6C84C" stroke="#9E6E1E" strokeWidth="1.1" />
                </g>
              ))}
            </>
          )}
          {plantId === 'cherry_tomato' && (
            <>
              {[
                { x: 38, y: 37 },
                { x: 55, y: 26 },
                { x: 72, y: 38 },
                { x: 56, y: 44 },
              ].map((t, i) => (
                <g key={i} transform={`translate(${t.x}, ${t.y})`}>
                  <circle cx="0" cy="0" r="6.8" fill="#E84B35" stroke="#912316" strokeWidth="1.3" />
                  <ellipse cx="-2" cy="-2.2" rx="2.1" ry="1.2" transform="rotate(-24 -2 -2.2)" fill="#FFD0C6" opacity="0.88" />
                  <path d="M-3 -6 L0 -8.5 L3 -6" fill="none" stroke="#3D854E" strokeWidth="1.4" strokeLinecap="round" />
                </g>
              ))}
            </>
          )}
          {plantId === 'mint' && (
            <>
              {[
                { x: 37, y: 32, r: -28 },
                { x: 55, y: 22, r: 0 },
                { x: 73, y: 32, r: 28 },
              ].map((lf, i) => (
                <g key={i} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.r})`}>
                  <ellipse cx="0" cy="0" rx="11" ry="6.5" fill="#52BA74" stroke="#246338" strokeWidth="1.4" />
                  <line x1="-8" y1="0" x2="8" y2="0" stroke="#B7F2C9" strokeWidth="1.3" strokeLinecap="round" />
                </g>
              ))}
              <text x="55" y="14" textAnchor="middle" fontSize="11">✨</text>
            </>
          )}
        </g>
      )}

      {/* Terracotta Pot with warm rim & sunlit highlight */}
      <ellipse cx="55" cy="110" rx="29" ry="5.5" fill="#4A2710" opacity="0.34" />
      <ellipse cx="55" cy="72" rx="28" ry="6.5" fill="#7D4F30" stroke="#5A3E32" strokeWidth="1.6" />
      <path
        d="M27 72 L83 72 L76 105 Q75 109 68 109 L42 109 Q35 109 34 105 Z"
        fill={`url(#gp-pot-${uid})`}
        stroke="#634333"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="24"
        y="68"
        width="62"
        height="9"
        rx="4"
        fill="#EA9F72"
        stroke="#634333"
        strokeWidth="1.9"
      />
      <path d="M35 80 L40 102" stroke="#FFF2E2" strokeWidth="2.4" strokeLinecap="round" opacity="0.52" />
    </svg>
  );
};

export const WindowsillGardenModal: React.FC<WindowsillGardenModalProps> = ({
  isOpen,
  garden,
  onWaterPlant,
  onHarvestPlant,
  onClose,
}) => {
  const [statusMessage, setStatusMessage] = useState<string>(
    'Натискай на горщики на квітучому підвіконні, щоб полити лієчкою та зібрати «Свіжий урожай +5 🐟»! 🌸'
  );
  const [wateringId, setWateringId] = useState<GardenPlantId | null>(null);
  const [harvestBurstId, setHarvestBurstId] = useState<GardenPlantId | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handlePotAction = (plantId: GardenPlantId) => {
    const stage = garden.slots[plantId] ?? 0;
    const meta = GARDEN_PLANTS[plantId];

    if (stage >= 3) {
      const res = onHarvestPlant(plantId);
      if (res.harvested) {
        sound.playSuccess();
        setHarvestBurstId(plantId);
        setStatusMessage(
          `Ура! Зібрано «${meta.name}»: +${res.coinsEarned} 🐟 та +1 🌿 «Свіжий урожай» (+${FRESH_HARVEST_SERVE_BONUS} 🐟 до наступного замовлення)!`
        );
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setHarvestBurstId(null), 1100);
      }
      return;
    }

    const res = onWaterPlant(plantId);
    if (res.grew) {
      sound.playPour();
      sound.playBrushSparkle(stage + 2);
      setWateringId(plantId);
      setStatusMessage(
        res.nowRipe
          ? `Ого! «${meta.name}» уже дозріла — натисни ще раз, щоб зібрати врожай (+${GARDEN_HARVEST_COINS} 🐟)! ✨`
          : `Кап-кап! «${meta.name}» попила водички і підросла! 💧`
      );
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setWateringId(null), 700);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3C281C]/52 p-2.5 sm:p-4 sm:backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Затишний садок на підвіконні"
            data-garden-modal="true"
            className="watercolor-card relative flex max-h-[92dvh] w-full max-w-[680px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#8A7BB5] bg-[#FAF4E8] shadow-[0_22px_52px_rgba(44,32,62,0.42)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#DDD0EA] bg-gradient-to-r from-[#F3ECFB] via-[#FFF6EB] to-[#EDF8F0] px-4 py-2.5 sm:px-5 sm:py-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6D4D92]">
                  Квітуче підвіконня з гліциніями • Без в’янення
                </p>
                <h2 className="font-handwriting text-2xl sm:text-3xl leading-tight font-bold text-[#4C345F]">
                  🌸 Затишний садок на підвіконні
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрити садок на підвіконні"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#C7B4DC] bg-[#FFFDF8] text-sm font-bold text-[#5A3E6E] hover:bg-[#F3ECFB]"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="cozy-scroll flex-1 overflow-y-auto px-3.5 py-3 sm:px-5 space-y-3">
              {/* Fresh Harvest Status Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#D4C4E6] bg-[#F7F1FC] px-3 py-1.5 text-xs font-bold text-[#4D326B]">
                <span>
                  🧺 Зібрано врожаїв: <strong>{garden.harvestCount}</strong>
                </span>
                <span
                  data-garden-fresh-charges="true"
                  className="rounded-full border border-[#84BE92] bg-[#FFFDF8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E5D34]"
                >
                  ✨ Свіжий урожай у запасі: {garden.freshHarvestCharges} (+
                  {FRESH_HARVEST_SERVE_BONUS} 🐟 до замовлень!)
                </span>
              </div>

              {/* REALISTIC PANORAMIC WISTERIA WINDOWSILL STAGE with the 4 Interactive Pots sitting on the sunlit oak ledge! */}
              <div
                data-garden-wisteria-stage="true"
                className="relative h-[225px] sm:h-[268px] w-full overflow-hidden rounded-3xl border-2 border-[#BFA2C8] shadow-md"
              >
                <AssetIllustration
                  src={CAFE_ASSETS.garden}
                  alt="Реалістичне квітуче підвіконня з гліциніями та садом"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                  imgClassName="h-full w-full object-cover object-center saturate-[1.05]"
                  fallback={
                    <div className="h-full w-full bg-gradient-to-b from-[#DCEEFB] via-[#E8F4E5] to-[#D4A16D]" />
                  }
                />

                {/* Soft sunlit warmth vignette on bottom ledge so pots feel grounded on the wood */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#5A3214]/28 to-transparent"
                />

                {/* 4 Living Interactive Terracotta Pots lined along the real sunlit wooden windowsill! */}
                <div className="absolute inset-x-2 sm:inset-x-6 bottom-1.5 sm:bottom-2 z-20 grid grid-cols-4 gap-1 sm:gap-2 items-end">
                  {GARDEN_PLANT_ORDER.map((plantId) => {
                    const meta = GARDEN_PLANTS[plantId];
                    const stage = garden.slots[plantId] ?? 0;
                    const isRipe = stage >= 3;
                    const isWatering = wateringId === plantId;
                    const isHarvesting = harvestBurstId === plantId;

                    return (
                      <motion.button
                        key={plantId}
                        type="button"
                        data-garden-pot={plantId}
                        whileHover={{ scale: 1.07, y: -3 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => handlePotAction(plantId)}
                        title={`${meta.name}: ${GARDEN_STAGE_LABELS[stage]} (${stage}/3)`}
                        className="relative flex flex-col items-center focus:outline-none cursor-pointer"
                      >
                        <AnimatePresence>
                          {isHarvesting && (
                            <motion.span
                              initial={{ opacity: 1, y: 0, scale: 0.8 }}
                              animate={{ opacity: 0, y: -28, scale: 1.25 }}
                              exit={{ opacity: 0 }}
                              className="pointer-events-none absolute -top-5 z-30 rounded-full border border-[#D99B2B] bg-[#FFF4C2] px-2 py-0.5 text-[11px] font-extrabold text-[#6E4008] shadow-sm whitespace-nowrap"
                            >
                              +{GARDEN_HARVEST_COINS} 🐟 ✨
                            </motion.span>
                          )}
                        </AnimatePresence>

                        <PlantPotSvg
                          plantId={plantId}
                          stage={stage}
                          isWatering={isWatering}
                        />

                        <span
                          className={`-mt-1 rounded-full border px-1.5 sm:px-2 py-0.5 text-[9.5px] sm:text-[10.5px] font-extrabold shadow-xs whitespace-nowrap ${
                            isRipe
                              ? 'border-[#C4831D] bg-gradient-to-b from-[#FFF3BA] to-[#F7CA57] text-[#543006]'
                              : 'border-[#D5B595] bg-[#FFFDF8]/95 text-[#5A3E32]'
                          }`}
                        >
                          {meta.emoji} {isRipe ? 'Зібрати!' : `${stage}/3`}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 4 Tactile Action Cards right under the sunny windowsill */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {GARDEN_PLANT_ORDER.map((plantId) => {
                  const meta = GARDEN_PLANTS[plantId];
                  const stage = garden.slots[plantId] ?? 0;
                  const isRipe = stage >= 3;

                  return (
                    <button
                      key={plantId}
                      type="button"
                      onClick={() => handlePotAction(plantId)}
                      className={`flex flex-col items-center justify-between gap-1 rounded-2xl border-2 px-2 py-2 text-center transition-all active:scale-96 ${
                        isRipe
                          ? 'border-[#D99B2B] bg-gradient-to-b from-[#FFFBE4] to-[#FCEBB6]'
                          : 'border-[#D9C4AA] bg-[#FFFDF8] hover:border-[#9E88C4]'
                      }`}
                    >
                      <span className="text-[11px] font-extrabold leading-tight text-[#5A3E32]">
                        {meta.emoji} {meta.name}
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-2 w-4 rounded-full border ${
                              stage >= step
                                ? isRipe
                                  ? 'border-[#C4831D] bg-[#F5BE42]'
                                  : 'border-[#4B915C] bg-[#74C487]'
                                : 'border-[#D9C7B2] bg-[#F5EDE1]'
                            }`}
                          />
                        ))}
                      </div>
                      <span
                        className={`mt-0.5 inline-flex w-full items-center justify-center rounded-xl border border-b-[3px] px-1.5 py-0.5 text-[10px] font-extrabold ${
                          isRipe
                            ? 'border-[#B67A1A] bg-gradient-to-b from-[#FFE699] to-[#F2BE48] text-[#543006]'
                            : 'border-[#5594B8] bg-gradient-to-b from-[#EBF7FD] to-[#C8E6F7] text-[#1E4F6E]'
                        }`}
                      >
                        {isRipe ? `🧺 +${GARDEN_HARVEST_COINS} 🐟` : '💧 Полити'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Warm Reaction Strip */}
              <div className="rounded-2xl border border-[#D8C5E2] bg-[#FFFDF8] px-3 py-2 text-center text-xs font-bold text-[#5A3E32]">
                🌸 {statusMessage}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
