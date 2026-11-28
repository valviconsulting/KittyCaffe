import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import {
  BIRTHDAY_FINALE_BONUS_COINS,
  BIRTHDAY_STORY_DAYS,
  BIRTHDAY_THEMES,
} from '../../data/birthdayStory';
import { DAY_EVENING_BONUS_COINS, DAY_THEMES } from '../../data/days';
import { GUESTS } from '../../data/guests';
import {
  MYSTERY_CLUES,
  MYSTERY_FINALE_BONUS_COINS,
  MYSTERY_STORY_DAYS,
  getDay2ChoiceMeta,
} from '../../data/recipeMystery';
import {
  STARLIGHT_FINALE_BONUS_COINS,
  STARLIGHT_STORY_DAYS,
  getStarlightDay2ChoiceMeta,
} from '../../data/starlightStory';
import {
  EXPEDITION_FINALE_BONUS_COINS,
  EXPEDITION_STORY_DAYS,
  TRAVELER_ROUTES,
} from '../../data/travelerExpedition';
import { WEATHER_CONFIG } from '../../data/weather';
import type {
  BirthdayThemeId,
  CafeLetter,
  DayMemoryEntry,
  DayProgressState,
  LunaStarlightStoryState,
  PuhBirthdayStoryState,
  RecipeMysteryStoryState,
  TravelerExpeditionStoryState,
  TravelerRouteId,
  WallArtState,
  WeatherType,
} from '../../types/game';
import { buildDayMemoryHighlight } from '../../utils/dayDirector';

export type DayJournalMode = 'morning' | 'evening' | 'diary';
export type DayJournalTab = 'stories' | 'letters' | 'days';

interface DayJournalModalProps {
  isOpen: boolean;
  mode: DayJournalMode;
  initialDiaryTab?: DayJournalTab;
  dayProgress: DayProgressState;
  dayHistory: DayMemoryEntry[];
  weather: WeatherType;
  puhBirthday: PuhBirthdayStoryState;
  recipeMystery: RecipeMysteryStoryState;
  lunaStarlight: LunaStarlightStoryState;
  travelerExpedition: TravelerExpeditionStoryState;
  unlockedLetters: CafeLetter[];
  readLetterIds: string[];
  wallArt: WallArtState;
  onStartDay: () => void;
  onAdvanceNextDay: () => void;
  onOpenBirthdayChooser: () => void;
  onOpenBirthdayPostcard: (theme?: BirthdayThemeId) => void;
  onOpenMysteryModal: (mode: 'intro' | 'clues' | 'solved') => void;
  onOpenStarlightModal: (mode: 'intro' | 'keepsake') => void;
  onOpenExpeditionModal: (
    mode: 'choose_route' | 'postcard',
    route?: TravelerRouteId
  ) => void;
  onMarkLetterRead: (id: string) => void;
  onOpenWallArt: () => void;
  onSpeakLetter?: (letterId: string, fallbackText: string) => void;
  onClose: () => void;
}

const LETTER_TINT_STYLES: Record<
  NonNullable<CafeLetter['paperTint']>,
  string
> = {
  cream: 'border-[#DFC29B] bg-gradient-to-br from-[#FFFDF7] to-[#FAF0DC]',
  blush: 'border-[#E5B0C2] bg-gradient-to-br from-[#FFF8FA] to-[#FCEAF0]',
  mint: 'border-[#A7CEB3] bg-gradient-to-br from-[#F7FCF8] to-[#E6F4EA]',
  lavender: 'border-[#C5B3DF] bg-gradient-to-br from-[#FAF8FE] to-[#EFE8FA]',
};

export const DayJournalModal: React.FC<DayJournalModalProps> = ({
  isOpen,
  mode,
  initialDiaryTab = 'stories',
  dayProgress,
  dayHistory,
  weather,
  puhBirthday,
  recipeMystery,
  lunaStarlight,
  travelerExpedition,
  unlockedLetters,
  readLetterIds,
  wallArt,
  onStartDay,
  onAdvanceNextDay,
  onOpenBirthdayChooser,
  onOpenBirthdayPostcard,
  onOpenMysteryModal,
  onOpenStarlightModal,
  onOpenExpeditionModal,
  onMarkLetterRead,
  onOpenWallArt,
  onSpeakLetter,
  onClose,
}) => {
  const [showHistoryInEvening, setShowHistoryInEvening] = useState(false);
  const [diaryTab, setDiaryTab] = useState<DayJournalTab>(initialDiaryTab);
  const [openLetterId, setOpenLetterId] = useState<string | null>(null);
  const readSet = new Set(readLetterIds);
  const unreadCount = unlockedLetters.filter((l) => !readSet.has(l.id)).length;
  const mysteryDay2Meta = getDay2ChoiceMeta(recipeMystery.day2Choice);
  const starlightDay2Meta = getStarlightDay2ChoiceMeta(lunaStarlight.day2Choice);
  const activeRouteMeta = travelerExpedition.route
    ? TRAVELER_ROUTES[travelerExpedition.route]
    : null;
  const anyOtherChapterActive = (
    except: 'birthday' | 'mystery' | 'starlight' | 'expedition'
  ) =>
    (except !== 'birthday' && puhBirthday.status === 'active') ||
    (except !== 'mystery' && recipeMystery.status === 'active') ||
    (except !== 'starlight' && lunaStarlight.status === 'active') ||
    (except !== 'expedition' && travelerExpedition.status === 'active');

  const theme = DAY_THEMES[dayProgress.themeId];
  const weatherMeta = WEATHER_CONFIG[weather];
  const latestEntry = dayHistory.find(
    (entry) => entry.dayNumber === dayProgress.dayNumber
  );
  const eveningHighlight =
    latestEntry?.highlight ?? buildDayMemoryHighlight(dayProgress);
  const activeBirthdayMeta = puhBirthday.theme
    ? BIRTHDAY_THEMES[puhBirthday.theme]
    : null;
  const isEveningOfBirthdayFinale =
    mode === 'evening' &&
    puhBirthday.status === 'completed' &&
    Boolean(activeBirthdayMeta) &&
    eveningHighlight === activeBirthdayMeta?.postcardMessage;
  const isEveningOfMysterySolved =
    mode === 'evening' &&
    recipeMystery.status === 'completed' &&
    recipeMystery.servedStepsToday.includes('mystery_day3_finale');
  const isEveningOfStarlightSolved =
    mode === 'evening' &&
    lunaStarlight.status === 'completed' &&
    lunaStarlight.servedStepsToday.includes('starlight_day3_finale');
  const isEveningOfExpeditionSolved =
    mode === 'evening' &&
    travelerExpedition.status === 'completed' &&
    travelerExpedition.servedStepsToday.includes('expedition_day3_return');

  const canDismissBackdrop = mode === 'diary';

  useEffect(() => {
    if (!isOpen || mode !== 'diary') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, mode, onClose]);

  const headerStyle =
    mode === 'evening'
      ? 'bg-gradient-to-r from-[#3D3148] via-[#4D3B56] to-[#5F4557] text-[#FFF8EC] border-[#8A6D8F]'
      : mode === 'morning'
        ? 'bg-gradient-to-r from-[#FFF1CC] via-[#FCE4B3] to-[#F9D8B0] text-[#5A3E32] border-[#DEB273]'
        : 'bg-gradient-to-r from-[#FAF0DD] via-[#F7E7CA] to-[#FAF0DD] text-[#5A3E32] border-[#DFC49F]';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3C281C]/48 p-3 sm:p-4 sm:backdrop-blur-[2px]"
          onClick={canDismissBackdrop ? onClose : undefined}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={
              mode === 'morning'
                ? `Ранок у Мур-Лате — День ${dayProgress.dayNumber}`
                : mode === 'evening'
                  ? `Вечірній щоденник — День ${dayProgress.dayNumber}`
                  : 'Щоденник спогадів кав’ярні'
            }
            data-day-journal-mode={mode}
            className="watercolor-card relative flex max-h-[88dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#8F6549] bg-[#FAF4E8] shadow-[0_22px_50px_rgba(48,26,12,0.38)]"
          >
            {/* Header */}
            <div
              className={`flex shrink-0 items-center justify-between gap-2 border-b-2 px-4 py-3 sm:px-5 ${headerStyle}`}
            >
              <div className="min-w-0">
                <p
                  className={`text-[10.5px] font-bold uppercase tracking-wider ${
                    mode === 'evening' ? 'text-[#F5D399]' : 'text-[#8B6242]'
                  }`}
                >
                  {mode === 'morning'
                    ? 'Ранок у кав’ярні «Мур-Лате»'
                    : mode === 'evening'
                      ? 'Вечірній щоденник спогадів'
                      : 'Книга Історій, Пошта і Щоденник'}
                </p>
                <h2 className="font-handwriting text-2xl sm:text-3xl leading-tight font-bold">
                  {mode === 'morning'
                    ? `${theme.icon} День ${dayProgress.dayNumber}: ${theme.title}`
                    : mode === 'evening'
                      ? `🌙 День ${dayProgress.dayNumber} завершено!`
                      : `📖 Історії «Мур-Лате» • День ${dayProgress.dayNumber}`}
                </h2>
              </div>

              {mode === 'diary' && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Закрити щоденник"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#CFA97F] bg-[#FFFDF8] text-sm font-bold text-[#6E4932] hover:bg-[#F5E4C8]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Body */}
            <div className="cozy-scroll flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3.5">
              {/* MODE 1: MORNING CARD */}
              {mode === 'morning' && (
                <>
                  <div className="rounded-2xl border-2 border-[#DFC097] bg-[#FFFDF8] p-3.5 sm:p-4 shadow-2xs space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold"
                        style={{
                          backgroundColor: theme.pillBg,
                          borderColor: theme.pillBorder,
                          color: theme.pillText,
                        }}
                      >
                        <span>{theme.icon}</span>
                        <span>{theme.title}</span>
                      </span>
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold"
                        style={{
                          backgroundColor: weatherMeta.pillBg,
                          borderColor: weatherMeta.pillBorder,
                          color: weatherMeta.pillText,
                        }}
                      >
                        <span>{weatherMeta.icon}</span>
                        <span>{weatherMeta.label}</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold leading-relaxed text-[#5A3E32]">
                      {theme.morningNote}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-[#7C5639]">
                      <span className="rounded-xl border border-[#E6CEAC] bg-[#FDF5E4] px-2.5 py-1">
                        🐾 План дня: {dayProgress.guestsTarget} гостей
                      </span>
                      <span className="rounded-xl border border-[#E5C17A] bg-[#FFF6D8] px-2.5 py-1 text-[#7A4E10]">
                        🎁 Вечірній бонус: +{DAY_EVENING_BONUS_COINS} 🐟
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-day-action="start-morning"
                    onClick={onStartDay}
                    className="w-full min-h-[46px] rounded-2xl border-2 border-[#3E7A56] border-b-4 bg-gradient-to-b from-[#94D3AA] to-[#6CB889] px-4 py-2.5 text-sm sm:text-base font-bold text-[#143D24] shadow-[0_6px_16px_rgba(78,150,104,0.34)] transition-all hover:brightness-105 active:translate-y-[2px] active:border-b-2"
                  >
                    ☕ Відкрити кав’ярню!
                  </button>

                  {travelerExpedition.status === 'not_started' &&
                    !anyOtherChapterActive('expedition') && (
                      <button
                        type="button"
                        data-expedition-open="choose_route"
                        onClick={() => {
                          onStartDay();
                          onOpenExpeditionModal('choose_route');
                        }}
                        className="w-full min-h-[42px] rounded-2xl border-2 border-[#A8783A] bg-gradient-to-r from-[#FFF5DD] via-[#FAF0DC] to-[#EAF5EE] px-3.5 py-2 text-xs font-bold text-[#5E3A10] shadow-2xs hover:brightness-98"
                      >
                        🧭 Глава 4: Дороги Котика-мандрівника (обери маршрут!) →
                      </button>
                    )}

                  {travelerExpedition.status === 'active' && activeRouteMeta && (
                    <div className="rounded-2xl border-2 border-[#B98643] bg-[#FFF6DF] px-3 py-2 text-xs font-bold text-[#5E3A10]">
                      🧭 Глава 4 «Дороги Котика-мандрівника» • День{' '}
                      {travelerExpedition.stageDay}/{EXPEDITION_STORY_DAYS} (
                      {activeRouteMeta.icon} {activeRouteMeta.shortTitle})
                    </div>
                  )}

                  {lunaStarlight.status === 'not_started' &&
                    !anyOtherChapterActive('starlight') && (
                      <button
                        type="button"
                        data-starlight-open="intro"
                        onClick={() => {
                          onStartDay();
                          onOpenStarlightModal('intro');
                        }}
                        className="w-full min-h-[42px] rounded-2xl border-2 border-[#8D71BF] bg-gradient-to-r from-[#F4EEFD] via-[#FFF9EE] to-[#EFE8FA] px-3.5 py-2 text-xs font-bold text-[#4A2E75] shadow-2xs hover:brightness-98"
                      >
                        🌟 Глава 3: Зоряна ніч Лисички Луни (Зорепад!) →
                      </button>
                    )}

                  {lunaStarlight.status === 'active' && (
                    <div className="rounded-2xl border-2 border-[#9B7FC9] bg-[#F4EEFD] px-3 py-2 text-xs font-bold text-[#492D73]">
                      🌟 Глава 3 «Зоряна ніч Лисички Луни» • День{' '}
                      {lunaStarlight.stageDay}/{STARLIGHT_STORY_DAYS}
                    </div>
                  )}

                  {recipeMystery.status === 'not_started' &&
                    !anyOtherChapterActive('mystery') && (
                      <button
                        type="button"
                        data-mystery-open="intro"
                        onClick={() => {
                          onStartDay();
                          onOpenMysteryModal('intro');
                        }}
                        className="w-full min-h-[42px] rounded-2xl border-2 border-[#C88E38] bg-gradient-to-r from-[#FFF6D8] via-[#FFFBF0] to-[#FCEFD2] px-3.5 py-2 text-xs font-bold text-[#663C09] shadow-2xs hover:brightness-98"
                      >
                        🔍 Глава 2: Таємниця загубленого рецепта (Марсель знайшов аркуш!) →
                      </button>
                    )}

                  {recipeMystery.status === 'active' && (
                    <div className="rounded-2xl border-2 border-[#D49F4A] bg-[#FFF7DF] px-3 py-2 text-xs font-bold text-[#683E0A]">
                      🔍 Глава 2 «Таємниця загубленого рецепта» • День{' '}
                      {recipeMystery.stageDay}/{MYSTERY_STORY_DAYS} • Підказок:{' '}
                      {recipeMystery.discoveredClues.length}/3
                    </div>
                  )}

                  {puhBirthday.status === 'not_started' &&
                    !anyOtherChapterActive('birthday') && (
                      <button
                        type="button"
                        data-birthday-open="chooser"
                        onClick={() => {
                          onStartDay();
                          onOpenBirthdayChooser();
                        }}
                        className="w-full min-h-[42px] rounded-2xl border-2 border-[#D2839E] bg-gradient-to-r from-[#FFF0F5] via-[#FFF6E5] to-[#FFF0F5] px-3.5 py-2 text-xs font-bold text-[#832C49] shadow-2xs hover:brightness-98"
                      >
                        🎂 Глава 1: підготувати День народження Пуха! →
                      </button>
                    )}

                  {puhBirthday.status === 'active' && activeBirthdayMeta && (
                    <div className="rounded-2xl border-2 border-[#D89AB0] bg-[#FDF1F5] px-3 py-2 text-xs font-bold text-[#7D2D48]">
                      🎂 Глава 1 «День народження Пуха» • День {puhBirthday.stageDay}/
                      {BIRTHDAY_STORY_DAYS} ({activeBirthdayMeta.icon}{' '}
                      {activeBirthdayMeta.title})
                    </div>
                  )}
                </>
              )}

              {/* MODE 2: EVENING SUMMARY */}
              {mode === 'evening' && (
                <>
                  {/* Storybook Highlight Quote */}
                  <div className="rounded-2xl border-2 border-[#D9B88C] bg-gradient-to-br from-[#FFFDF7] to-[#FAF0DC] p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5E36]">
                        ✨ Спогад дня • {theme.icon} {theme.title}
                      </span>
                      <span className="rounded-full border border-[#5E9C74] bg-[#E2F4E8] px-2 py-0.5 text-[10.5px] font-bold text-[#1B5531]">
                        🎁 +{DAY_EVENING_BONUS_COINS} 🐟 бонус
                      </span>
                    </div>
                    <p className="font-handwriting text-xl sm:text-2xl leading-snug font-bold text-[#5A3E32]">
                      «{eveningHighlight}»
                    </p>
                  </div>

                  {/* Guests Visited Today */}
                  <div className="rounded-2xl border-2 border-[#DFC4A1] bg-[#FFFDF8] p-3 space-y-2">
                    <p className="text-[11px] font-bold text-[#7F593D]">
                      🐾 Хто завітав сьогодні ({dayProgress.guestsServedToday.length}/
                      {dayProgress.guestsTarget}):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {dayProgress.guestsServedToday.map((guestId, idx) => {
                        const g = GUESTS[guestId];
                        return (
                          <span
                            key={`${guestId}-${idx}`}
                            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold text-[#5A3E32]"
                            style={{
                              backgroundColor: g.accentBg,
                              borderColor: g.accentBorder,
                            }}
                          >
                            <span>{guestId === 'mandrivnyk' ? '🎒' : '🐾'}</span>
                            <span>{g.name}</span>
                          </span>
                        );
                      })}
                    </div>

                    {/* Today's Counters */}
                    <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
                      <span className="rounded-xl border border-[#E3BE73] bg-[#FDF5DC] px-2.5 py-1 text-[#7B5218]">
                        🐟 Зароблено: {dayProgress.coinsEarnedToday}
                      </span>
                      {dayProgress.latteArtToday > 0 && (
                        <span className="rounded-xl border border-[#D8A1B4] bg-[#FDF1F5] px-2.5 py-1 text-[#7E314A]">
                          🎨 Лате-артів: {dayProgress.latteArtToday}
                        </span>
                      )}
                      {dayProgress.takeawayToday > 0 && (
                        <span className="rounded-xl border border-[#DFB257] bg-[#FFF5D8] px-2.5 py-1 text-[#7A4E14]">
                          🏃 Із собою: {dayProgress.takeawayToday}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Special Chapter 4 Expedition Postcard Banner */}
                  {isEveningOfExpeditionSolved && activeRouteMeta && (
                    <button
                      type="button"
                      data-expedition-open="postcard"
                      onClick={() =>
                        onOpenExpeditionModal('postcard', activeRouteMeta.id)
                      }
                      className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#B37C3A] bg-gradient-to-r from-[#FFF5DA] via-[#FFFDF5] to-[#EBF7EE] px-3.5 py-2.5 text-left shadow-sm transition-transform hover:scale-[1.01]"
                    >
                      <div className="min-w-0">
                        <p className="font-handwriting text-xl leading-none font-bold text-[#5A360D]">
                          🧭 Повернення з «{activeRouteMeta.title}»!
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#6E4932]">
                          «Мокко мандрівника» + компас на стійці (+
                          {EXPEDITION_FINALE_BONUS_COINS} 🐟)
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#9E6C2D] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#5A360D]">
                        Листівка →
                      </span>
                    </button>
                  )}

                  {/* Special Chapter 3 Starlight Night Keepsake Banner */}
                  {isEveningOfStarlightSolved && (
                    <button
                      type="button"
                      data-starlight-open="keepsake"
                      onClick={() => onOpenStarlightModal('keepsake')}
                      className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#8D70C2] bg-gradient-to-r from-[#EFE8FA] via-[#FFFBF0] to-[#F4EEFD] px-3.5 py-2.5 text-left shadow-sm transition-transform hover:scale-[1.01]"
                    >
                      <div className="min-w-0">
                        <p className="font-handwriting text-xl leading-none font-bold text-[#4A2E75]">
                          🌟 Зорепад у «Мур-Лате» та «Зоряний коктейль Луни»!
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#6E4932]">
                          Коктейль у книзі + телескоп на стійці (+
                          {STARLIGHT_FINALE_BONUS_COINS} 🐟)
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#7E60B3] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#4A2E75]">
                        Відкрити →
                      </span>
                    </button>
                  )}

                  {/* Special Chapter 2 Mystery Solved Banner */}
                  {isEveningOfMysterySolved && (
                    <button
                      type="button"
                      data-mystery-open="solved"
                      onClick={() => onOpenMysteryModal('solved')}
                      className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#D4972C] bg-gradient-to-r from-[#FFF6D6] via-[#FFFDF5] to-[#FCEEF3] px-3.5 py-2.5 text-left shadow-sm transition-transform hover:scale-[1.01]"
                    >
                      <div className="min-w-0">
                        <p className="font-handwriting text-xl leading-none font-bold text-[#663A08]">
                          ⭐ Розгадано «Золоте какао «Мур-Лате»»!
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#6E4932]">
                          Легендарний рецепт у книзі + Золота книга на стійці (+
                          {MYSTERY_FINALE_BONUS_COINS} 🐟)
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#B87D20] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#663A08]">
                        Відкрити →
                      </span>
                    </button>
                  )}

                  {/* Special Birthday Finale Postcard Banner */}
                  {isEveningOfBirthdayFinale && activeBirthdayMeta && (
                    <button
                      type="button"
                      data-birthday-open="postcard"
                      onClick={() => onOpenBirthdayPostcard(activeBirthdayMeta.id)}
                      className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#D37F9B] bg-gradient-to-r from-[#FFF0F5] via-[#FFF7DE] to-[#EFF9F2] px-3.5 py-2.5 text-left shadow-sm transition-transform hover:scale-[1.01]"
                    >
                      <div className="min-w-0">
                        <p className="font-handwriting text-xl leading-none font-bold text-[#7D2B46]">
                          💌 Отримано пам’ятну листівку Пуха!
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#6E4932]">
                          {activeBirthdayMeta.icon} {activeBirthdayMeta.title} • Подарунок +{BIRTHDAY_FINALE_BONUS_COINS} 🐟
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#C26E8A] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#832C49]">
                        Відкрити →
                      </span>
                    </button>
                  )}

                  {/* Primary Next-Day Action */}
                  <button
                    type="button"
                    data-day-action="next-day"
                    onClick={() => {
                      setShowHistoryInEvening(false);
                      onAdvanceNextDay();
                    }}
                    className="w-full min-h-[46px] rounded-2xl border-2 border-[#B37524] border-b-4 bg-gradient-to-b from-[#FFE69F] to-[#F3BE5B] px-4 py-2.5 text-sm sm:text-base font-bold text-[#5C3508] shadow-[0_6px_16px_rgba(209,144,44,0.34)] transition-all hover:brightness-105 active:translate-y-[2px] active:border-b-2"
                  >
                    ☀️ Почати День {dayProgress.dayNumber + 1} →
                  </button>

                  {dayHistory.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShowHistoryInEvening((v) => !v)}
                      className="w-full rounded-xl border border-[#D5B692] bg-[#F7EBD7] px-3 py-1.5 text-xs font-bold text-[#6E492D] hover:bg-[#F2E0C4]"
                    >
                      {showHistoryInEvening
                        ? '▲ Сховати попередні сторінки'
                        : `📖 Переглянути попередні дні (${dayHistory.length - 1})`}
                    </button>
                  )}

                  {showHistoryInEvening && (
                    <div className="space-y-2 pt-1">
                      {dayHistory
                        .filter((e) => e.dayNumber !== dayProgress.dayNumber)
                        .map((entry) => {
                          const entryTheme = DAY_THEMES[entry.themeId];
                          return (
                            <div
                              key={entry.dayNumber}
                              className="rounded-2xl border border-[#DFC4A1] bg-[#FFFDF8] p-2.5 text-xs"
                            >
                              <div className="flex items-center justify-between gap-2 font-bold text-[#5A3E32]">
                                <span>
                                  {entryTheme.icon} День {entry.dayNumber} •{' '}
                                  {entryTheme.title}
                                </span>
                                <span className="text-[#8B5D1C]">
                                  +{entry.coinsEarned} 🐟
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] font-semibold text-[#7A573F]">
                                {entry.highlight}
                              </p>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </>
              )}

              {/* MODE 3: 3-TAB STORY BOOK, MAILBOX & DAY JOURNAL */}
              {mode === 'diary' && (
                <>
                  {/* Clear 3-Tab Hub: Stories | Mailbox | Days */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      data-diary-tab="stories"
                      onClick={() => setDiaryTab('stories')}
                      className={`relative min-h-[38px] rounded-2xl border-2 px-2 py-1.5 text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                        diaryTab === 'stories'
                          ? 'border-[#B87F2E] bg-[#FFF2CC] text-[#593409] shadow-2xs'
                          : 'border-[#DFC6A6] bg-[#FFFDF8] text-[#7D593D] hover:bg-[#FAF1E2]'
                      }`}
                    >
                      ✨ Історії
                      {(recipeMystery.status === 'active' ||
                        puhBirthday.status === 'active' ||
                        lunaStarlight.status === 'active' ||
                        travelerExpedition.status === 'active') && (
                        <span className="ml-1 inline-block h-2 w-2 rounded-full bg-[#E69A28]" />
                      )}
                    </button>
                    <button
                      type="button"
                      data-diary-tab="letters"
                      onClick={() => setDiaryTab('letters')}
                      className={`relative min-h-[38px] rounded-2xl border-2 px-2 py-1.5 text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                        diaryTab === 'letters'
                          ? 'border-[#C26E8A] bg-[#FCE8EF] text-[#7D2B46] shadow-2xs'
                          : 'border-[#DFC6A6] bg-[#FFFDF8] text-[#7D593D] hover:bg-[#FAF1E2]'
                      }`}
                    >
                      💌 Пошта
                      {unreadCount > 0 && (
                        <span className="ml-1 inline-flex items-center rounded-full bg-[#E85C84] px-1.5 py-0.2 text-[9px] font-bold text-white">
                          +{unreadCount}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      data-diary-tab="days"
                      onClick={() => setDiaryTab('days')}
                      className={`min-h-[38px] rounded-2xl border-2 px-2 py-1.5 text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                        diaryTab === 'days'
                          ? 'border-[#8F6549] bg-[#F7E5C8] text-[#4E2F18] shadow-2xs'
                          : 'border-[#DFC6A6] bg-[#FFFDF8] text-[#7D593D] hover:bg-[#FAF1E2]'
                      }`}
                    >
                      📖 Дні ({dayHistory.length})
                    </button>
                  </div>

                  {diaryTab === 'letters' ? (
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold text-[#7D583C]">
                        У поштовій скриньці «Мур-Лате» зберігаються листи від друзів ({unlockedLetters.length}). Натисни на конверт, щоб прочитати!
                      </p>

                      {unlockedLetters.map((letter) => {
                        const isRead = readSet.has(letter.id);
                        const isExpanded = openLetterId === letter.id;
                        const tintClass =
                          LETTER_TINT_STYLES[letter.paperTint ?? 'cream'];

                        return (
                          <div
                            key={letter.id}
                            data-letter-id={letter.id}
                            className={`rounded-2xl border-2 transition-all shadow-2xs overflow-hidden ${tintClass}`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                const nextOpen = isExpanded ? null : letter.id;
                                setOpenLetterId(nextOpen);
                                if (!isRead) onMarkLetterRead(letter.id);
                              }}
                              className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="text-xl leading-none shrink-0">
                                  {letter.fromEmoji}
                                </span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="truncate text-xs font-bold text-[#5A3E32]">
                                      {letter.title}
                                    </span>
                                    {!isRead && (
                                      <span className="shrink-0 rounded-full bg-[#E85C84] px-1.5 py-0.2 text-[9px] font-bold text-white">
                                        Новий!
                                      </span>
                                    )}
                                  </div>
                                  <span className="block text-[10.5px] font-semibold text-[#856045]">
                                    Від: {letter.fromName} • День {letter.unlockMinDay}+
                                  </span>
                                </div>
                              </div>
                              <span className="shrink-0 text-sm">
                                {isExpanded ? '▲' : letter.stampEmoji}
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="border-t border-[#8C6242]/15 px-3.5 py-3 bg-[#FFFDF9]/75">
                                <p className="font-handwriting text-xl leading-snug font-bold text-[#5A3E32]">
                                  {letter.body}
                                </p>
                                <div className="mt-2.5 flex items-center justify-between gap-2">
                                  {onSpeakLetter ? (
                                    <button
                                      type="button"
                                      data-letter-speak="true"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onSpeakLetter(
                                          letter.id,
                                          `${letter.title}. ${letter.body}`
                                        );
                                      }}
                                      className="inline-flex min-h-[30px] items-center gap-1 rounded-xl border border-[#D4A968] bg-[#FFF5DA] px-2.5 py-1 text-[11px] font-bold text-[#6A410B] hover:bg-[#FDE9B2] active:scale-95 transition-transform"
                                    >
                                      <span aria-hidden="true">🔊</span>
                                      <span>Прочитати</span>
                                    </button>
                                  ) : (
                                    <span />
                                  )}
                                  <p className="text-right text-[11px] font-bold text-[#8A6142]">
                                    — {letter.fromName} {letter.stampEmoji}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : diaryTab === 'stories' ? (
                    <div className="space-y-3">
                      {/* CHAPTER 4 CARD: TRAVELER'S ROADS */}
                      <div
                        data-story-card="traveler-expedition"
                        className="rounded-2xl border-2 border-[#B98643] bg-gradient-to-br from-[#FFF6DD] via-[#FFFDF8] to-[#ECF7EF] p-3.5 shadow-2xs space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-handwriting text-xl leading-none font-bold text-[#5C360D]">
                            🧭 Глава 4: Дороги Котика-мандрівника
                          </span>
                          {travelerExpedition.status === 'active' &&
                            activeRouteMeta && (
                              <span className="rounded-full border border-[#B07C38] bg-[#FFFDF8] px-2 py-0.5 text-[10.5px] font-bold text-[#633A0B]">
                                День {travelerExpedition.stageDay}/
                                {EXPEDITION_STORY_DAYS} • {activeRouteMeta.icon}{' '}
                                {activeRouteMeta.shortTitle}
                              </span>
                            )}
                          {travelerExpedition.completedRoutes.length > 0 &&
                            travelerExpedition.status !== 'active' && (
                              <span className="rounded-full border border-[#5D9B73] bg-[#E3F5E9] px-2 py-0.5 text-[10.5px] font-bold text-[#1D5632]">
                                🗺️ Маршрутів: {travelerExpedition.completedRoutes.length}/3
                              </span>
                            )}
                        </div>

                        {travelerExpedition.status === 'not_started' && (
                          <>
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Обери маршрут експедиції (М’ятна долина, Шоколадні пагорби чи Соснова бухта), збери Мандрівнику дорожній пакунок із побажанням і відкрий «🧭 Мокко мандрівника» та компас на стійку!
                            </p>
                            {anyOtherChapterActive('expedition') ? (
                              <p className="rounded-xl border border-[#DFC092] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-[#7A5124]">
                                ✨ Спочатку заверши поточну главу, а потім вирушимо в експедицію з Мандрівником!
                              </p>
                            ) : (
                              <button
                                type="button"
                                data-expedition-open="choose_route"
                                onClick={() =>
                                  onOpenExpeditionModal('choose_route')
                                }
                                className="min-h-[38px] rounded-xl border-2 border-[#9B6929] border-b-[3px] bg-gradient-to-b from-[#FFE6A1] to-[#EFC061] px-3.5 py-1.5 text-xs font-bold text-[#522E07] hover:brightness-103"
                              >
                                🧭 Обрати маршрут експедиції →
                              </button>
                            )}
                          </>
                        )}

                        {travelerExpedition.status === 'active' &&
                          activeRouteMeta && (
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              {travelerExpedition.stageDay === 1
                                ? `День 1/3 — збери Котику-мандрівнику дорожній пакунок у «${activeRouteMeta.title}»!`
                                : travelerExpedition.stageDay === 2
                                  ? `День 2/3 — Кіт Персик принесе листівку з «${activeRouteMeta.title}»!`
                                  : `День 3/3 — Котик-мандрівник повертається з «${activeRouteMeta.title}» по легендарне «Мокко мандрівника»!`}
                            </p>
                          )}

                        {travelerExpedition.completedRoutes.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {travelerExpedition.completedRoutes.map((rid) => {
                              const rm = TRAVELER_ROUTES[rid];
                              return (
                                <button
                                  key={rid}
                                  type="button"
                                  data-expedition-open={`postcard-${rid}`}
                                  onClick={() =>
                                    onOpenExpeditionModal('postcard', rid)
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border-2 border-[#C49657] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#5C370E] shadow-2xs hover:bg-[#FFF3D4]"
                                >
                                  <span>{rm.icon}</span>
                                  <span>{rm.shortTitle}</span>
                                </button>
                              );
                            })}
                            {travelerExpedition.status !== 'active' &&
                              !anyOtherChapterActive('expedition') &&
                              travelerExpedition.completedRoutes.length < 3 && (
                                <button
                                  type="button"
                                  data-expedition-open="choose_route"
                                  onClick={() =>
                                    onOpenExpeditionModal('choose_route')
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#B98E62] bg-[#FAF0DE] px-2.5 py-1 text-[11px] font-bold text-[#6F4724] hover:bg-[#F5E4C8]"
                                >
                                  🗺️ Новий маршрут ({travelerExpedition.completedRoutes.length}/3)
                                </button>
                              )}
                          </div>
                        )}
                      </div>

                      {/* CHAPTER 3 CARD: LUNA'S STARLIGHT NIGHT */}
                      <div
                        data-story-card="luna-starlight"
                        className="rounded-2xl border-2 border-[#9A7EC9] bg-gradient-to-br from-[#F4EEFD] via-[#FFFDF8] to-[#FFF6DF] p-3.5 shadow-2xs space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-handwriting text-xl leading-none font-bold text-[#4A2D75]">
                            🌟 Глава 3: Зоряна ніч Лисички Луни
                          </span>
                          {lunaStarlight.status === 'active' && (
                            <span className="rounded-full border border-[#8E70C2] bg-[#FFFDF8] px-2 py-0.5 text-[10.5px] font-bold text-[#4B2E75]">
                              День {lunaStarlight.stageDay}/{STARLIGHT_STORY_DAYS}
                            </span>
                          )}
                          {lunaStarlight.status === 'completed' && (
                            <span className="rounded-full border border-[#6A4CA3] bg-[#EAE1FA] px-2 py-0.5 text-[10.5px] font-bold text-[#3F246B]">
                              ✨ Зорепад відкрито!
                            </span>
                          )}
                        </div>

                        {lunaStarlight.status === 'not_started' && (
                          <>
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Лисичка Луна мріє влаштувати вечір падаючих зірок для всіх друзів! Допоможи їй зробити запрошення «із собою», обери назву сузір’я й відкрий «✨ Зорепад у вікні» та «Зоряний коктейль Луни»!
                            </p>
                            {anyOtherChapterActive('starlight') ? (
                              <p className="rounded-xl border border-[#CBB4E6] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-[#5A3A87]">
                                ✨ Спочатку заверши поточну главу, а потім одразу почнемо Зоряну ніч із Луною!
                              </p>
                            ) : (
                              <button
                                type="button"
                                data-starlight-open="intro"
                                onClick={() => onOpenStarlightModal('intro')}
                                className="min-h-[38px] rounded-xl border-2 border-[#6B4EA3] border-b-[3px] bg-gradient-to-b from-[#A387D8] to-[#7B5DB5] px-3.5 py-1.5 text-xs font-bold text-[#FFFDF8] hover:brightness-105"
                              >
                                🌟 Почати Зоряну ніч →
                              </button>
                            )}
                          </>
                        )}

                        {lunaStarlight.status === 'active' && (
                          <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                            {lunaStarlight.stageDay === 1
                              ? 'День 1/3 — поговори з Лисичкою Луною в залі й підготуй перше запрошення «із собою»!'
                              : lunaStarlight.stageDay === 2
                                ? 'День 2/3 — Мія допоможе назвати сузір’я, а Марсель принесе латунний телескоп!'
                                : 'День 3/3 — за вікном спалахнув Зорепад! Приготуй «Зоряний коктейль Луни»!'}
                          </p>
                        )}

                        {lunaStarlight.status === 'completed' && (
                          <div className="space-y-2">
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Над «Мур-Лате» сяє{' '}
                              <strong>
                                {starlightDay2Meta
                                  ? `«${starlightDay2Meta.commemorativeLabel}»`
                                  : 'зоряне небо Луни'}
                              </strong>
                              , а в Книзі рецептів — легендарний «Зоряний коктейль Луни»!
                            </p>
                            <button
                              type="button"
                              data-starlight-open="keepsake"
                              onClick={() => onOpenStarlightModal('keepsake')}
                              className="min-h-[36px] rounded-xl border-2 border-[#8E70C2] bg-[#FFFDF8] px-3 py-1 text-xs font-bold text-[#4A2E75] hover:bg-[#EFE8FA]"
                            >
                              ✨ Пам’ятна картка й перемикач Зорепаду →
                            </button>
                          </div>
                        )}
                      </div>

                      {/* CHAPTER 2 CARD: DETECTIVE MYSTERY */}
                      <div
                        data-story-card="recipe-mystery"
                        className="rounded-2xl border-2 border-[#D49E48] bg-gradient-to-br from-[#FFF9E4] via-[#FFFDF7] to-[#FCEFD4] p-3.5 shadow-2xs space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-handwriting text-xl leading-none font-bold text-[#663A08]">
                            🔍 Глава 2: Таємниця загубленого рецепта
                          </span>
                          {recipeMystery.status === 'active' && (
                            <span className="rounded-full border border-[#C6892C] bg-[#FFFDF8] px-2 py-0.5 text-[10.5px] font-bold text-[#6E400A]">
                              День {recipeMystery.stageDay}/{MYSTERY_STORY_DAYS} •{' '}
                              {recipeMystery.discoveredClues.length}/3 підказки
                            </span>
                          )}
                          {recipeMystery.status === 'completed' && (
                            <span className="rounded-full border border-[#5D9B73] bg-[#E3F5E9] px-2 py-0.5 text-[10.5px] font-bold text-[#1D5632]">
                              ⭐ Розгадано!
                            </span>
                          )}
                        </div>

                        {recipeMystery.status === 'not_started' && (
                          <>
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Ведмедик Марсель знайшов потертий аркуш легендарного напою «Мур-Лате»! Збери за 3 дні 3 підказки від друзів, зроби власний вибір у діалогах і відкрий рецепт назавжди!
                            </p>
                            {anyOtherChapterActive('mystery') ? (
                              <p className="rounded-xl border border-[#DFC092] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-[#855A2A]">
                                ✨ Спочатку заверши поточну главу, а потім одразу почнемо розслідування з Марселем!
                              </p>
                            ) : (
                              <button
                                type="button"
                                data-mystery-open="intro"
                                onClick={() => onOpenMysteryModal('intro')}
                                className="min-h-[38px] rounded-xl border-2 border-[#B37524] border-b-[3px] bg-gradient-to-b from-[#FFE69F] to-[#F3BE5B] px-3.5 py-1.5 text-xs font-bold text-[#5C3508] hover:brightness-98"
                              >
                                🔍 Почати детективну історію →
                              </button>
                            )}
                          </>
                        )}

                        {recipeMystery.status === 'active' && (
                          <>
                            <div className="grid grid-cols-3 gap-1.5">
                              {MYSTERY_CLUES.map((clue) => {
                                const found =
                                  recipeMystery.discoveredClues.includes(
                                    clue.id
                                  );
                                return (
                                  <div
                                    key={clue.id}
                                    className={`rounded-xl border px-2 py-1.5 text-center text-[10px] font-bold ${
                                      found
                                        ? 'border-[#82B892] bg-[#EAF7EE] text-[#1D5632]'
                                        : 'border-dashed border-[#D4B68C] bg-[#FAF2E3] text-[#8A674B]'
                                    }`}
                                  >
                                    <span className="block text-xs">
                                      {found ? `${clue.finderEmoji} ✓` : '🔒'}
                                    </span>
                                    <span>Уривок {clue.id}</span>
                                  </div>
                                );
                              })}
                            </div>
                            <p className="text-[11px] font-semibold leading-snug text-[#6D4735]">
                              {recipeMystery.stageDay === 1
                                ? 'День 1/3 — поговори з Ведмедиком Марселем у залі й отримай Уривок №1!'
                                : recipeMystery.stageDay === 2
                                  ? 'День 2/3 — Сова Софія та Кіт Персик принесуть Уривки №2 і №3!'
                                  : 'День 3/3 — усі підказки зібрано! Приготуй «Золоте какао» для Марселя!'}
                            </p>
                            <button
                              type="button"
                              data-mystery-open="clues"
                              onClick={() => onOpenMysteryModal('clues')}
                              className="min-h-[36px] rounded-xl border-2 border-[#B88032] bg-[#FFFDF8] px-3 py-1 text-xs font-bold text-[#663C09] hover:bg-[#FFF3D4]"
                            >
                              📜 Відкрити дошку підказок ({recipeMystery.discoveredClues.length}/3) →
                            </button>
                          </>
                        )}

                        {recipeMystery.status === 'completed' && (
                          <div className="space-y-2">
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Ти розкрила таємницю та повернула легендарне{' '}
                              <strong>
                                «Золоте какао «Мур-Лате»»
                                {mysteryDay2Meta
                                  ? ` (${mysteryDay2Meta.commemorativeLabel})`
                                  : ''}
                              </strong>{' '}
                              у Книгу рецептів!
                            </p>
                            <button
                              type="button"
                              data-mystery-open="solved"
                              onClick={() => onOpenMysteryModal('solved')}
                              className="min-h-[36px] rounded-xl border-2 border-[#C88E35] bg-[#FFFDF8] px-3 py-1 text-xs font-bold text-[#663A08] hover:bg-[#FFF2CC]"
                            >
                              ⭐ Пам’ятна картка та сувенір →
                            </button>
                          </div>
                        )}
                      </div>

                      {/* CHAPTER 1 CARD: PUFF'S BIRTHDAY */}
                      <div
                        data-story-card="puh-birthday"
                        className="rounded-2xl border-2 border-[#D99BB0] bg-gradient-to-br from-[#FFF3F7] via-[#FFF9EE] to-[#F3FAF5] p-3.5 shadow-2xs space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-handwriting text-xl leading-none font-bold text-[#7C2C47]">
                            🎂 Глава 1: День народження Пуха
                          </span>
                          {puhBirthday.status === 'active' && activeBirthdayMeta && (
                            <span className="rounded-full border border-[#C97B95] bg-[#FFFDF8] px-2 py-0.5 text-[10.5px] font-bold text-[#832C49]">
                              День {puhBirthday.stageDay}/{BIRTHDAY_STORY_DAYS} •{' '}
                              {activeBirthdayMeta.icon} {activeBirthdayMeta.shortTitle}
                            </span>
                          )}
                        </div>

                        {puhBirthday.status === 'not_started' && (
                          <>
                            <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                              Луна та Мія готують секретне свято для Кошеняти Пуха! Обери тему декору (полунична, космічна або лісова) на 3 ігрові дні.
                            </p>
                            {anyOtherChapterActive('birthday') ? (
                              <p className="rounded-xl border border-[#E5B8C7] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-[#832C49]">
                                ✨ Спочатку заверши поточну главу, а потім влаштуємо свято Пуха!
                              </p>
                            ) : (
                              <button
                                type="button"
                                data-birthday-open="chooser"
                                onClick={onOpenBirthdayChooser}
                                className="min-h-[38px] rounded-xl border-2 border-[#C7728F] border-b-[3px] bg-gradient-to-b from-[#FCE6EE] to-[#F4C4D5] px-3.5 py-1.5 text-xs font-bold text-[#7C2643] hover:brightness-98"
                              >
                                ✨ Обрати тему свята →
                              </button>
                            )}
                          </>
                        )}

                        {puhBirthday.status === 'active' && activeBirthdayMeta && (
                          <p className="text-xs font-semibold leading-snug text-[#6D4735]">
                            {puhBirthday.stageDay === 1
                              ? 'День 1/3 — прикрашаємо залу прапорцями й тестуємо перші святкові смаколики!'
                              : puhBirthday.stageDay === 2
                                ? 'День 2/3 — генеральна репетиція меню та святкового декору на стійці!'
                                : 'День 3/3 — великий День народження Пуха! Іменинник завітає 5-м гостем!'}
                          </p>
                        )}

                        {puhBirthday.completedThemes.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {puhBirthday.completedThemes.map((tid) => {
                              const m = BIRTHDAY_THEMES[tid];
                              return (
                                <button
                                  key={tid}
                                  type="button"
                                  data-birthday-open={`postcard-${tid}`}
                                  onClick={() => onOpenBirthdayPostcard(tid)}
                                  className="inline-flex items-center gap-1 rounded-full border-2 border-[#C98EA2] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#7C2C47] shadow-2xs hover:bg-[#FCEAF0]"
                                >
                                  <span>💌</span>
                                  <span>
                                    {m.icon} {m.shortTitle} листівка
                                  </span>
                                </button>
                              );
                            })}
                            {puhBirthday.status !== 'active' &&
                              !anyOtherChapterActive('birthday') &&
                              puhBirthday.completedThemes.length < 3 && (
                                <button
                                  type="button"
                                  data-birthday-open="chooser"
                                  onClick={onOpenBirthdayChooser}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#B98E62] bg-[#FAF0DE] px-2.5 py-1 text-[11px] font-bold text-[#6F4724] hover:bg-[#F5E4C8]"
                                >
                                  ✨ Нова тема ({puhBirthday.completedThemes.length}/3)
                                </button>
                              )}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                  {/* Today's Live Progress Card */}
                  <div className="rounded-2xl border-2 border-[#D7B58A] bg-[#FFFDF8] p-3.5 shadow-2xs space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold"
                        style={{
                          backgroundColor: theme.pillBg,
                          borderColor: theme.pillBorder,
                          color: theme.pillText,
                        }}
                      >
                        <span>{theme.icon}</span>
                        <span>
                          День {dayProgress.dayNumber}: {theme.title}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-[#7B5218]">
                        🐟 Сьогодні: +{dayProgress.coinsEarnedToday}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#6F4D37]">
                      {theme.morningNote}
                    </p>

                    {/* 5 Guest Progress Slots */}
                    <div className="grid grid-cols-5 gap-1.5 pt-0.5">
                      {Array.from({ length: dayProgress.guestsTarget }).map(
                        (_, idx) => {
                          const servedId = dayProgress.guestsServedToday[idx];
                          const g = servedId ? GUESTS[servedId] : null;
                          return (
                            <div
                              key={idx}
                              className={`flex flex-col items-center justify-center rounded-xl border px-1 py-1.5 text-center ${
                                g
                                  ? 'border-[#84B894] bg-[#EAF7EE]'
                                  : 'border-dashed border-[#D6BA96] bg-[#FAF3E6]'
                              }`}
                            >
                              <span className="text-sm leading-none">
                                {g
                                  ? servedId === 'mandrivnyk'
                                    ? '🎒'
                                    : '🐾'
                                  : '○'}
                              </span>
                              <span className="mt-0.5 w-full truncate text-[9.5px] font-bold text-[#5A3E32]">
                                {g ? g.name.split(' ')[1] ?? g.name : `Гість ${idx + 1}`}
                              </span>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Step 06 Creative Personalization Card: Child's Own Wall Painting */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#D4B186] bg-gradient-to-r from-[#FFF9EC] via-[#FDF2DC] to-[#FAF0E4] p-3 shadow-2xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {wallArt.dataUrl ? (
                        <img
                          src={wallArt.dataUrl}
                          alt={wallArt.title || 'Твоя картина'}
                          className="h-11 w-14 shrink-0 rounded-lg border-2 border-[#8C5A34] object-cover shadow-xs"
                        />
                      ) : (
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-[#C79B6B] bg-[#FFFDF8] text-xl">
                          🎨
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
                          🖼️ Моя картина на стіні
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#7A563C] truncate">
                          {wallArt.dataUrl
                            ? wallArt.visible
                              ? `Висить у залі${wallArt.title ? `: «${wallArt.title}»` : '!'}`
                              : 'Збережено (можна повісити знову)'
                            : 'Намалюй власну картину й повісь її в кав’ярні!'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-wall-art-open="true"
                      onClick={onOpenWallArt}
                      className="shrink-0 min-h-[38px] rounded-xl border-2 border-[#A87544] border-b-[3px] bg-gradient-to-b from-[#FFF5DF] to-[#F3D5A3] px-3 py-1 text-xs font-bold text-[#5A3615] hover:brightness-98"
                    >
                      {wallArt.dataUrl ? 'Домалювати' : 'Малювати →'}
                    </button>
                  </div>

                  {/* Past Completed Days */}
                  <div className="space-y-2">
                    <h3 className="font-handwriting text-xl font-bold text-[#5A3E32]">
                      ✨ Збережені спогади ({dayHistory.length})
                    </h3>

                    {dayHistory.length === 0 ? (
                      <div className="rounded-2xl border-2 border-dashed border-[#D7BC9A] bg-[#F7ECDA]/70 p-4 text-center text-xs font-semibold text-[#7F5A3E]">
                        Заверши сьогоднішній день ({dayProgress.guestsTarget}{' '}
                        гостей), і тут з’явиться твоя перша сторінка спогадів та
                        вечірній подарунок +{DAY_EVENING_BONUS_COINS} 🐟!
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {dayHistory.map((entry) => {
                          const entryTheme = DAY_THEMES[entry.themeId];
                          const entryWeather = WEATHER_CONFIG[entry.weather];
                          return (
                            <div
                              key={entry.dayNumber}
                              className="rounded-2xl border-2 border-[#DFC4A1] bg-[#FFFDF8] p-3 shadow-2xs"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#5A3E32]">
                                  {entryTheme.icon} День {entry.dayNumber} —{' '}
                                  {entryTheme.title}
                                </span>
                                <div className="flex items-center gap-1.5 text-[10.5px] font-bold">
                                  <span className="rounded-full bg-[#FAF0DC] px-2 py-0.5 text-[#7A5026]">
                                    {entryWeather.icon}
                                  </span>
                                  <span className="rounded-full bg-[#FDF5DC] px-2 py-0.5 text-[#7B5218]">
                                    +{entry.coinsEarned} 🐟
                                  </span>
                                </div>
                              </div>
                              <p className="mt-1.5 text-xs font-semibold leading-snug text-[#6F4D37]">
                                «{entry.highlight}»
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {entry.guestsServed.map((gid, i) => (
                                  <span
                                    key={`${gid}-${i}`}
                                    className="rounded-full bg-[#F6EBDC] px-2 py-0.5 text-[10px] font-bold text-[#6F4C34]"
                                  >
                                    {GUESTS[gid].name}
                                  </span>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                    </>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
