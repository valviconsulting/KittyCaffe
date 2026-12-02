import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useId, useRef, useState } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import { sound } from '../../services/sound';
import type {
  MarzipanCareState,
  MarzipanEquipped,
  MarzipanPose,
} from '../../types/game';
import {
  MARZIPAN_BRUSH_REACTIONS,
  MARZIPAN_GIFT_BOX_COINS,
  MARZIPAN_JOY_MAX,
  MARZIPAN_SUNBEAM_REACTIONS,
  MARZIPAN_TREAT_CATALOG,
  type MarzipanTreatId,
} from '../../utils/marzipanLife';
import { AssetIllustration } from '../common/AssetIllustration';
import { MarzipanAccessoriesOverlaySvg } from '../svg/MarzipanAccessoriesSvg';
import { MarzipanCatSvg } from '../svg/MarzipanCatSvg';

type RoomGameMode = 'yarn' | 'sunbeam' | 'brush';

interface MarzipanCareModalProps {
  isOpen: boolean;
  coins: number;
  currentDayNumber: number;
  equippedAccessories: MarzipanEquipped;
  care: MarzipanCareState;
  onGiveTreat: (treatId: MarzipanTreatId, cost: number) => boolean;
  onCompleteYarnRound: () => { gotDailyBonus: boolean; giftBoxTriggered: boolean };
  onCompleteSunbeamRound: () => boolean;
  onCompleteBrushRound: () => boolean;
  onOpenWardrobe?: () => void;
  onClose: () => void;
}

const YARN_SPOTS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 24, y: 58 },
  { x: 74, y: 46 },
  { x: 48, y: 74 },
  { x: 28, y: 76 },
  { x: 76, y: 72 },
  { x: 56, y: 44 },
];

const MINI_GAME_TARGET = 5;

export const MarzipanCareModal: React.FC<MarzipanCareModalProps> = ({
  isOpen,
  coins,
  currentDayNumber,
  equippedAccessories,
  care,
  onGiveTreat,
  onCompleteYarnRound,
  onCompleteSunbeamRound,
  onCompleteBrushRound,
  onOpenWardrobe,
  onClose,
}) => {
  const uid = useId().replace(/:/g, '');
  const [gameMode, setGameMode] = useState<RoomGameMode>('yarn');
  const [marzipanMoodText, setMarzipanMoodText] = useState<string>(
    'Муррр~ Обери гру внизу або пригости мене смаколиком — разом зберемо подарунок! 🎁'
  );
  const [roomPose, setRoomPose] = useState<MarzipanPose>('wave');
  const [catPos, setCatPos] = useState<{ x: number; y: number }>({ x: 50, y: 63 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isPouncing, setIsPouncing] = useState(false);

  // Yarn mini-game state
  const [yarnHits, setYarnHits] = useState(0);
  const [yarnSpotIdx, setYarnSpotIdx] = useState(1);

  // Sunbeam chase mini-game state
  const [sunbeamPos, setSunbeamPos] = useState<{ x: number; y: number }>({
    x: 68,
    y: 58,
  });
  const [sunbeamHits, setSunbeamHits] = useState(0);
  const lastSunbeamScoreAtRef = useRef<number>(0);

  // Brushing mini-game state
  const [brushHits, setBrushHits] = useState(0);
  const [brushStrokeKey, setBrushStrokeKey] = useState(0);

  // Flying treat & celebration states
  const [flyingTreat, setFlyingTreat] = useState<{
    id: number;
    emoji: string;
  } | null>(null);
  const [sparkleBurstKey, setSparkleBurstKey] = useState(0);
  const [giftBoxBanner, setGiftBoxBanner] = useState(false);

  const poseTimerRef = useRef<number | null>(null);
  const pounceTimerRef = useRef<number | null>(null);
  const treatTimerRef = useRef<number | null>(null);
  const giftTimerRef = useRef<number | null>(null);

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
      if (poseTimerRef.current) window.clearTimeout(poseTimerRef.current);
      if (pounceTimerRef.current) window.clearTimeout(pounceTimerRef.current);
      if (treatTimerRef.current) window.clearTimeout(treatTimerRef.current);
      if (giftTimerRef.current) window.clearTimeout(giftTimerRef.current);
    };
  }, []);

  const triggerHappyPose = (msg: string, durationMs = 1250) => {
    setMarzipanMoodText(msg);
    setRoomPose('happy');
    setIsPouncing(true);
    setSparkleBurstKey((k) => k + 1);
    if (pounceTimerRef.current) window.clearTimeout(pounceTimerRef.current);
    pounceTimerRef.current = window.setTimeout(() => setIsPouncing(false), 420);
    if (poseTimerRef.current) window.clearTimeout(poseTimerRef.current);
    poseTimerRef.current = window.setTimeout(() => setRoomPose('awake'), durationMs);
  };

  const triggerGiftBoxCelebration = () => {
    setGiftBoxBanner(true);
    sound.playBestFriendFanfare();
    triggerHappyPose(
      `УРА-А-А!! Усі 3 шкали повні — Марципан дарує тобі Сюрприз: +${MARZIPAN_GIFT_BOX_COINS} 🐟!! 🎁✨`,
      2600
    );
    if (giftTimerRef.current) window.clearTimeout(giftTimerRef.current);
    giftTimerRef.current = window.setTimeout(() => setGiftBoxBanner(false), 3200);
  };

  const moveCatTo = (targetX: number, targetY: number) => {
    const clampedX = Math.max(20, Math.min(80, targetX));
    const clampedY = Math.max(46, Math.min(76, targetY));
    setFacingLeft(clampedX < catPos.x);
    setCatPos({ x: clampedX, y: clampedY });
  };

  const handleSwitchGameMode = (mode: RoomGameMode) => {
    sound.playPop();
    setGameMode(mode);
    setRoomPose('awake');
    if (mode === 'brush') {
      moveCatTo(50, 62);
      setMarzipanMoodText(
        'Муррр~ Погладь мене чарівною щіточкою 5 разів, щоб шерстка засяяла! 🪮✨'
      );
    } else if (mode === 'sunbeam') {
      moveCatTo(42, 64);
      setSunbeamPos({ x: 70, y: 58 });
      setMarzipanMoodText(
        'Води сонячним промінчиком по килимку або натискай — я його ловитиму! ✨🐾'
      );
    } else {
      moveCatTo(46, 64);
      setMarzipanMoodText(
        'Натискай на рожевий клубочок — дивись, як я стрибаю за ним! 🧶🐾'
      );
    }
  };

  const handleTreatClick = (
    treatId: MarzipanTreatId,
    cost: number,
    emoji: string,
    reaction: string
  ) => {
    if (cost > 0 && coins < cost) {
      sound.playGentleOops();
      setRoomPose('oops');
      setMarzipanMoodText(
        'На лосось потрібно 5 🐟, але хрумка рибка й молочко завжди у мисочці!'
      );
      if (poseTimerRef.current) window.clearTimeout(poseTimerRef.current);
      poseTimerRef.current = window.setTimeout(() => setRoomPose('awake'), 1200);
      return;
    }

    const giftTriggered = onGiveTreat(treatId, cost);
    setFlyingTreat({ id: Date.now(), emoji });
    moveCatTo(29, 68);
    sound.playTreatCrunch();
    if (treatTimerRef.current) window.clearTimeout(treatTimerRef.current);
    treatTimerRef.current = window.setTimeout(() => {
      setFlyingTreat(null);
      sound.playPurr();
    }, 680);

    if (giftTriggered) {
      triggerGiftBoxCelebration();
    } else {
      triggerHappyPose(reaction, 1450);
    }
  };

  const handleTapYarn = () => {
    const spot = YARN_SPOTS[yarnSpotIdx];
    // Marzipan leaps right to where the yarn ball was!
    moveCatTo(spot.x, Math.min(74, spot.y + 4));

    const nextHits = yarnHits + 1;
    setYarnSpotIdx((prev) => (prev + 1 + (nextHits % 2)) % YARN_SPOTS.length);

    if (nextHits >= MINI_GAME_TARGET) {
      setYarnHits(0);
      const { gotDailyBonus, giftBoxTriggered } = onCompleteYarnRound();
      if (giftBoxTriggered) {
        triggerGiftBoxCelebration();
      } else if (gotDailyBonus) {
        sound.playSuccess();
        triggerHappyPose(
          'Ура-а-а! Муррр! Під килимком я знайшов золоту рибку: +5 🐟 для кав’ярні! 🧶✨',
          2000
        );
      } else {
        sound.playPurr();
        triggerHappyPose(
          'Хи-хи, який веселий клубочок! Шкала веселощів підросла! 🧶💖',
          1500
        );
      }
      return;
    }

    setYarnHits(nextHits);
    sound.playStickerPop();
    triggerHappyPose(
      `Стриб! Плюх лапкою! (${nextHits}/${MINI_GAME_TARGET}) — лови рожевий клубочок! 🧶`,
      700
    );
  };

  const handleSunbeamPointer = (
    e: React.PointerEvent<HTMLDivElement>,
    forceScore = false
  ) => {
    if (gameMode !== 'sunbeam') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const relY = Math.max(38, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    setSunbeamPos({ x: relX, y: relY });

    const now = Date.now();
    const dist = Math.hypot(relX - catPos.x, relY - catPos.y);
    if (!forceScore && (dist < 14 || now - lastSunbeamScoreAtRef.current < 560)) {
      return;
    }

    lastSunbeamScoreAtRef.current = now;
    moveCatTo(relX, Math.min(75, relY));
    const nextHits = sunbeamHits + 1;

    if (nextHits >= MINI_GAME_TARGET) {
      setSunbeamHits(0);
      const giftTriggered = onCompleteSunbeamRound();
      if (giftTriggered) {
        triggerGiftBoxCelebration();
      } else {
        sound.playPurr();
        triggerHappyPose(
          'Ура! Я спіймав золотого сонячного зайчика! Шкала веселощів росте! ✨💛',
          1600
        );
      }
      return;
    }

    setSunbeamHits(nextHits);
    sound.playBrushSparkle(nextHits);
    const phrase =
      MARZIPAN_SUNBEAM_REACTIONS[nextHits % MARZIPAN_SUNBEAM_REACTIONS.length];
    triggerHappyPose(`${phrase} (${nextHits}/${MINI_GAME_TARGET})`, 750);
  };

  const handleBrushStroke = () => {
    const nextHits = brushHits + 1;
    setBrushStrokeKey((k) => k + 1);
    moveCatTo(50, 62);

    if (nextHits >= MINI_GAME_TARGET) {
      setBrushHits(0);
      const giftTriggered = onCompleteBrushRound();
      if (giftTriggered) {
        triggerGiftBoxCelebration();
      } else {
        sound.playPurr();
        triggerHappyPose(
          'Муррр-муррр!! Моя шерстка сяє золотом! Шкала ніжності підросла! 💖✨',
          1700
        );
      }
      return;
    }

    setBrushHits(nextHits);
    sound.playBrushSparkle(nextHits + 1);
    const phrase =
      MARZIPAN_BRUSH_REACTIONS[nextHits % MARZIPAN_BRUSH_REACTIONS.length];
    triggerHappyPose(`${phrase} (${nextHits}/${MINI_GAME_TARGET})`, 850);
  };

  const dailyRewardAvailable = care.lastPlayRewardDay < currentDayNumber;
  const yarnSpot = YARN_SPOTS[yarnSpotIdx];
  const activePoseSrc =
    CAFE_ASSETS.marzipanPoses[roomPose] ?? CAFE_ASSETS.marzipan;

  const joyMeters = [
    {
      id: 'satiety',
      icon: '🐟',
      label: 'Ситість',
      value: care.joySatiety,
      activeBg: 'bg-[#F3B748] border-[#B97B1D]',
      pillBg: 'bg-[#FFF7E2] border-[#E4BE72] text-[#6B420D]',
    },
    {
      id: 'play',
      icon: '🧶',
      label: 'Веселощі',
      value: care.joyPlay,
      activeBg: 'bg-[#EB81A0] border-[#B64C6D]',
      pillBg: 'bg-[#FFF0F5] border-[#E5A7BC] text-[#7E2845]',
    },
    {
      id: 'affection',
      icon: '💖',
      label: 'Ніжність',
      value: care.joyAffection,
      activeBg: 'bg-[#74BD8F] border-[#3F825A]',
      pillBg: 'bg-[#EDF9F1] border-[#96CCA7] text-[#1D5A36]',
    },
  ] as const;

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
            aria-label="Затишний куточок Марципана"
            data-marzipan-care-modal="true"
            className="watercolor-card relative flex max-h-[92dvh] w-full max-w-[580px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#D19564] bg-[#FAF4E8] shadow-[0_22px_52px_rgba(48,26,12,0.42)]"
          >
            {/* Header with Direct Fitting Room Button */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#E6CBA8] bg-gradient-to-r from-[#FFF2DE] via-[#FCEAD2] to-[#FCEEF3] px-3.5 py-2.5 sm:px-5 sm:py-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#9A6238]">
                  Затишна кімнатка • 3 ігри + сюрпризи
                </p>
                <h2 className="font-handwriting text-xl sm:text-2xl leading-tight font-bold text-[#5A3E32]">
                  🐱 Куточок Марципана
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {onOpenWardrobe && (
                  <button
                    type="button"
                    data-marzipan-open-wardrobe="true"
                    onClick={() => {
                      sound.playPop();
                      onOpenWardrobe();
                    }}
                    title="Перейти у Примірочну Марципана (капелюшки, окуляри, шарфики)"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full border-2 border-[#C8925A] bg-gradient-to-b from-[#FFFDF7] to-[#F7E4C3] px-2.5 sm:px-3 py-1 text-[11px] font-bold text-[#5A3E32] shadow-2xs hover:brightness-98 active:scale-95 transition-transform"
                  >
                    <span aria-hidden="true">👗</span>
                    <span>Примірочна</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Закрити куточок Марципана"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#D6AF85] bg-[#FFFDF8] text-sm font-bold text-[#6E4932] hover:bg-[#F5E4C8]"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="cozy-scroll flex-1 overflow-y-auto px-3.5 py-3 sm:px-5 space-y-2.5">
              {/* 3 Positive-Only Joy Pillars -> Gift Box (+10 fish) */}
              <div
                data-marzipan-joy-bar="true"
                className="flex flex-wrap items-center justify-between gap-1.5"
              >
                <div className="grid flex-1 grid-cols-3 gap-1.5 min-w-[220px]">
                  {joyMeters.map((m) => (
                    <div
                      key={m.id}
                      data-joy-pillar={m.id}
                      className={`flex flex-col sm:flex-row items-center justify-between gap-0.5 sm:gap-1 rounded-xl border px-1.5 sm:px-2 py-1 text-[10px] sm:text-[10.5px] font-bold ${m.pillBg}`}
                    >
                      <span className="whitespace-nowrap">
                        {m.icon} {m.label}
                      </span>
                      <span className="flex shrink-0 items-center gap-0.5">
                        {Array.from({ length: MARZIPAN_JOY_MAX }).map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-2.5 w-2.5 rounded-full border transition-all ${
                              idx < m.value
                                ? `${m.activeBg} scale-105`
                                : 'border-[#D5BEA4] bg-[#FFFDF9]'
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  title="Заповни всі 3 шкали радості, щоб отримати Подарунок (+10 🐟)!"
                  className="shrink-0 rounded-xl border border-[#DFB054] bg-[#FFF5D4] px-2 py-1 text-[10px] font-extrabold text-[#6E420A]"
                >
                  🎁 → +{MARZIPAN_GIFT_BOX_COINS} 🐟
                  {care.giftBoxesClaimed > 0 ? ` (${care.giftBoxesClaimed})` : ''}
                </span>
              </div>

              {/* INTERACTIVE COZY PET ROOM STAGE */}
              <div
                data-marzipan-room-stage="true"
                onPointerDown={(e) => {
                  if (gameMode === 'sunbeam') handleSunbeamPointer(e, true);
                }}
                onPointerMove={(e) => {
                  if (gameMode === 'sunbeam' && (e.buttons > 0 || e.pointerType === 'mouse')) {
                    handleSunbeamPointer(e, false);
                  }
                }}
                className={`relative h-[206px] sm:h-[228px] w-full overflow-hidden rounded-3xl border-2 border-[#CFA16E] shadow-inner select-none ${
                  gameMode === 'sunbeam' ? 'cursor-crosshair' : ''
                }`}
              >
                {/* Illustrated Cozy Room SVG Backdrop (sunlit wall, parquet floor, oval rug, scratching post, bowl) */}
                <svg
                  viewBox="0 0 560 240"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`rm-wall-${uid}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FCEFD9" />
                      <stop offset="100%" stopColor="#F3DCBA" />
                    </linearGradient>
                    <linearGradient id={`rm-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#DEB17E" />
                      <stop offset="100%" stopColor="#C18952" />
                    </linearGradient>
                    <linearGradient id={`rm-sun-${uid}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFF7C8" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#FFF7C8" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id={`rm-rug-${uid}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FCE7EE" />
                      <stop offset="72%" stopColor="#F3CBD8" />
                      <stop offset="100%" stopColor="#DF9FB4" />
                    </radialGradient>
                  </defs>
                  {/* Warm plaster wall + baseboard + oak floorboards */}
                  <rect x="0" y="0" width="560" height="114" fill={`url(#rm-wall-${uid})`} />
                  <rect x="0" y="106" width="560" height="10" fill="#D5A673" stroke="#7A5236" strokeWidth="1.4" />
                  <rect x="0" y="116" width="560" height="124" fill={`url(#rm-floor-${uid})`} />
                  <g stroke="#9E6A3A" strokeWidth="1.2" opacity="0.28">
                    <line x1="0" y1="145" x2="560" y2="145" />
                    <line x1="0" y1="178" x2="560" y2="178" />
                    <line x1="0" y1="212" x2="560" y2="212" />
                  </g>

                  {/* Left Cozy Sunlit Window + Diagonal Sunbeam */}
                  <rect x="26" y="12" width="112" height="74" rx="10" fill="#CFEAF7" stroke="#8C5D39" strokeWidth="4" />
                  <line x1="82" y1="12" x2="82" y2="86" stroke="#8C5D39" strokeWidth="3.5" />
                  <line x1="26" y1="49" x2="138" y2="49" stroke="#8C5D39" strokeWidth="3.5" />
                  <circle cx="52" cy="30" r="10" fill="#FFE68A" opacity="0.85" />
                  <polygon points="28,86 136,86 286,238 110,238" fill={`url(#rm-sun-${uid})`} />

                  {/* Right Cozy Cat Scratching Post */}
                  <g transform="translate(462, 46)">
                    <ellipse cx="36" cy="96" rx="34" ry="10" fill="#9E6A3D" opacity="0.35" />
                    <rect x="10" y="84" width="52" height="12" rx="6" fill="#E8C9A2" stroke="#6E4A32" strokeWidth="2" />
                    <rect x="28" y="20" width="16" height="66" rx="4" fill="#D7B281" stroke="#6E4A32" strokeWidth="2" />
                    <g stroke="#9D7648" strokeWidth="1.5" opacity="0.65">
                      <line x1="29" y1="32" x2="43" y2="32" />
                      <line x1="29" y1="44" x2="43" y2="44" />
                      <line x1="29" y1="56" x2="43" y2="56" />
                      <line x1="29" y1="68" x2="43" y2="68" />
                    </g>
                    <rect x="8" y="10" width="56" height="14" rx="7" fill="#F2D7B6" stroke="#6E4A32" strokeWidth="2" />
                    <path d="M16 24 Q10 42 18 52" fill="none" stroke="#8C5D39" strokeWidth="1.5" />
                    <circle cx="18" cy="54" r="5.5" fill="#F39AB4" stroke="#6E4A32" strokeWidth="1.4" />
                  </g>

                  {/* Soft Oval Woven Pastel Rug in Center */}
                  <ellipse cx="290" cy="180" rx="176" ry="48" fill={`url(#rm-rug-${uid})`} stroke="#B87A8E" strokeWidth="2.4" />
                  <ellipse cx="290" cy="180" rx="154" ry="38" fill="none" stroke="#FFF4F7" strokeWidth="2.2" strokeDasharray="7 6" opacity="0.85" />

                  {/* Porcelain Cat Bowl at Bottom-Left */}
                  <g transform="translate(44, 174)">
                    <ellipse cx="38" cy="34" rx="34" ry="7" fill="#6B3F1B" opacity="0.28" />
                    <path
                      d="M10 14 L66 14 L72 32 C68 38 8 38 4 32 Z"
                      fill="#FFF8EC"
                      stroke="#7C5438"
                      strokeWidth="2.2"
                    />
                    <ellipse cx="38" cy="14" rx="28" ry="6.5" fill="#EBD3B4" stroke="#7C5438" strokeWidth="2" />
                    <text x="38" y="29" textAnchor="middle" fontSize="11" fill="#C97B48">🐟</text>
                  </g>
                </svg>

                {/* Flying Treat Arc into the Ceramic Bowl */}
                <AnimatePresence>
                  {flyingTreat && (
                    <motion.div
                      key={flyingTreat.id}
                      initial={{ left: '54%', top: '86%', scale: 1.35, opacity: 1 }}
                      animate={{ left: '15%', top: '72%', scale: 0.9, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.52, ease: 'easeInOut' }}
                      className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 text-3xl drop-shadow-md"
                    >
                      {flyingTreat.emoji}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* GAME 2 OVERLAY: Moving Golden Sunbeam Spot */}
                {gameMode === 'sunbeam' && (
                  <motion.div
                    data-sunbeam-spot="true"
                    initial={false}
                    animate={{ left: `${sunbeamPos.x}%`, top: `${sunbeamPos.y}%` }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F5BD42] bg-[#FFF4B8]/85 shadow-[0_0_24px_8px_rgba(255,212,86,0.8)]"
                  >
                    <span className="text-xl" aria-hidden="true">☀️</span>
                  </motion.div>
                )}

                {/* LIVING MARZIPAN INSIDE THE COZY ROOM */}
                <motion.button
                  type="button"
                  data-room-marzipan="true"
                  initial={false}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (gameMode === 'brush') {
                      handleBrushStroke();
                    } else {
                      sound.playPurr();
                      triggerHappyPose('Муррр~ Як приємно, коли ти мене гладиш! ♥', 1100);
                    }
                  }}
                  animate={{
                    left: `${catPos.x}%`,
                    top: `${catPos.y}%`,
                    scale: isPouncing ? 1.11 : 1,
                    y: isPouncing ? -10 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 210, damping: 18 }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                  aria-label={
                    gameMode === 'brush'
                      ? 'Почесати Марципана щіточкою'
                      : 'Погладити Марципана в кімнатці'
                  }
                >
                  <div
                    style={{
                      transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
                      transition: 'transform 180ms ease',
                    }}
                    className="relative aspect-[8/7] h-[96px] sm:h-[112px]"
                  >
                    <AssetIllustration
                      src={activePoseSrc}
                      alt="Марципан у затишній кімнатці"
                      className="h-full w-full drop-shadow-[0_6px_8px_rgba(88,46,16,0.28)]"
                      imgClassName="h-full w-full object-fill"
                      fallback={
                        <MarzipanCatSvg
                          isPurring={roomPose === 'happy'}
                          className="h-full w-full"
                        />
                      }
                    />
                    <MarzipanAccessoriesOverlaySvg
                      equipped={equippedAccessories}
                      pose={roomPose}
                    />
                  </div>

                  {/* Bursting sparkles & rising hearts on treat/brush/pounce */}
                  <AnimatePresence>
                    {sparkleBurstKey > 0 && isPouncing && (
                      <motion.div
                        key={sparkleBurstKey}
                        initial={{ opacity: 1, scale: 0.7 }}
                        animate={{ opacity: 0, scale: 1.4, y: -22 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65 }}
                        className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 flex gap-1.5 text-base"
                      >
                        <span>✨</span>
                        <span className="text-[#E96A90]">♥</span>
                        <span>✨</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Animated Wooden Brush gliding across fur during Brushing game */}
                  <AnimatePresence>
                    {gameMode === 'brush' && brushStrokeKey > 0 && (
                      <motion.span
                        key={brushStrokeKey}
                        initial={{ x: -26, y: -14, rotate: -25, opacity: 1 }}
                        animate={{ x: 26, y: 4, rotate: 18, opacity: 0 }}
                        transition={{ duration: 0.45 }}
                        className="pointer-events-none absolute top-4 left-1/2 text-2xl drop-shadow"
                      >
                        🪮
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* GAME 1 OVERLAY: Interactive Bouncy Yarn Ball */}
                {gameMode === 'yarn' && (
                  <motion.button
                    type="button"
                    data-yarn-ball="true"
                    initial={false}
                    aria-label="Спіймати рожевий клубочок ниток"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTapYarn();
                    }}
                    animate={{
                      left: `${yarnSpot.x}%`,
                      top: `${yarnSpot.y}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.84, rotate: 28 }}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C86684] bg-gradient-to-br from-[#FCE0E9] to-[#F3A5BC] text-2xl shadow-[0_6px_14px_rgba(146,62,88,0.34)]"
                  >
                    🧶
                  </motion.button>
                )}

                {/* GAME 3 OVERLAY: Prominent Kid-Friendly Brush Action Button */}
                {gameMode === 'brush' && (
                  <motion.button
                    type="button"
                    data-marzipan-brush-btn="true"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBrushStroke();
                    }}
                    className="absolute bottom-2.5 right-3 z-30 inline-flex items-center gap-1.5 rounded-2xl border-2 border-[#4F9167] border-b-[4px] bg-gradient-to-b from-[#EAF9EF] to-[#BCE3C8] px-3 py-1.5 text-xs font-extrabold text-[#194C2D] shadow-md"
                  >
                    <span className="text-base" aria-hidden="true">🪮</span>
                    <span>Почесати ({brushHits}/{MINI_GAME_TARGET})</span>
                  </motion.button>
                )}

                {/* Progress Pill inside top-right corner of room */}
                <div className="pointer-events-none absolute top-2 right-2.5 z-20 rounded-full border border-[#DFBE8C] bg-[#FFFDF8]/92 px-2.5 py-0.5 text-[10px] font-extrabold text-[#6E441A] shadow-2xs">
                  {gameMode === 'yarn'
                    ? `🧶 ${yarnHits}/${MINI_GAME_TARGET} ${dailyRewardAvailable ? '• +5 🐟' : ''}`
                    : gameMode === 'sunbeam'
                      ? `✨ ${sunbeamHits}/${MINI_GAME_TARGET}`
                      : `🪮 ${brushHits}/${MINI_GAME_TARGET}`}
                </div>

                {/* GIFT BOX CELEBRATION OVERLAY */}
                <AnimatePresence>
                  {giftBoxBanner && (
                    <motion.div
                      data-marzipan-gift-banner="true"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      className="pointer-events-none absolute inset-x-4 top-3 z-40 flex items-center justify-center gap-2 rounded-2xl border-2 border-[#D99B2B] bg-gradient-to-r from-[#FFF6CF] via-[#FFE9A3] to-[#FFF6CF] px-3 py-2 text-center shadow-lg"
                    >
                      <span className="text-2xl" aria-hidden="true">🎁</span>
                      <span className="font-handwriting text-xl sm:text-2xl font-bold text-[#613606]">
                        Подарунок від Марципана: +{MARZIPAN_GIFT_BOX_COINS} 🐟!
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3 Big Picture-Selectable Mini-Game Tabs (zero reading needed!) */}
              <div
                data-marzipan-game-tabs="true"
                className="grid grid-cols-3 gap-2"
              >
                {(
                  [
                    {
                      id: 'yarn' as const,
                      emoji: '🧶',
                      title: 'Клубочок',
                      sub: dailyRewardAvailable ? 'Сюрприз +5 🐟' : 'Стрибай!',
                    },
                    {
                      id: 'sunbeam' as const,
                      emoji: '✨',
                      title: 'Промінчик',
                      sub: 'Води по килимку',
                    },
                    {
                      id: 'brush' as const,
                      emoji: '🪮',
                      title: 'Щіточка',
                      sub: 'Почухай котика',
                    },
                  ] as const
                ).map((t) => {
                  const active = gameMode === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      data-room-game-tab={t.id}
                      aria-pressed={active}
                      onClick={() => handleSwitchGameMode(t.id)}
                      className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-1.5 text-center transition-all ${
                        active
                          ? 'border-[#C97B93] border-b-[4px] bg-gradient-to-b from-[#FFF2F6] to-[#FAD8E3] text-[#78213E] shadow-xs scale-[1.01]'
                          : 'border-[#DFC3A0] border-b-[3px] bg-[#FFFDF8] text-[#6E4A32] hover:bg-[#FAF0DF]'
                      }`}
                    >
                      <span className="text-lg leading-none" aria-hidden="true">
                        {t.emoji}
                      </span>
                      <span className="mt-0.5 text-[11px] sm:text-xs font-extrabold leading-tight">
                        {t.title}
                      </span>
                      <span className="text-[9px] font-bold opacity-80 leading-tight">
                        {t.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Marzipan Live Speech Reaction Strip */}
              <div className="rounded-2xl border border-[#E4C7A2] bg-[#FFFDF8] px-3 py-2 text-center shadow-2xs">
                <p className="text-xs sm:text-[13px] font-bold leading-snug text-[#5A3E32]">
                  💬 {marzipanMoodText}
                </p>
              </div>

              {/* Cat-Safe Cozy Treats Tray */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
                    🐟 Насипати у мисочку:
                  </h3>
                  <span className="text-[10px] font-bold text-[#8A6346]">
                    Смаколиків: {care.treatsGiven} • Ігор: {care.yarnGamesPlayed}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {MARZIPAN_TREAT_CATALOG.map((treat) => (
                    <button
                      key={treat.id}
                      type="button"
                      data-marzipan-treat={treat.id}
                      onClick={() =>
                        handleTreatClick(
                          treat.id,
                          treat.cost,
                          treat.emoji,
                          treat.reaction
                        )
                      }
                      className="barista-tile flex flex-col items-center justify-center gap-0.5 rounded-2xl px-2 py-2 text-center"
                      style={{
                        backgroundImage: treat.bgGradient,
                        borderColor: treat.borderColor,
                      }}
                    >
                      <span className="text-xl leading-none" aria-hidden="true">
                        {treat.emoji}
                      </span>
                      <span
                        className="text-[11px] font-bold leading-tight"
                        style={{ color: treat.textColor }}
                      >
                        {treat.name}
                      </span>
                      <span className="text-[9.5px] font-bold text-[#2D6E45]">
                        {treat.freeLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
