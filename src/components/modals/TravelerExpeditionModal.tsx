import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import { DRINK_RECIPES } from '../../data/recipes';
import {
  EXPEDITION_FINALE_BONUS_COINS,
  TRAVELER_ROUTES,
  TRAVELER_ROUTE_ORDER,
  getExpeditionDay2ChoiceMeta,
} from '../../data/travelerExpedition';
import type {
  TravelerExpeditionStoryState,
  TravelerRouteId,
} from '../../types/game';
import { AssetIllustration } from '../common/AssetIllustration';
import { DrinkPreviewSvg } from '../svg/DrinkVisualSvg';
import { GuestCharacterSvg } from '../svg/GuestCharacterSvg';

export type ExpeditionModalMode = 'choose_route' | 'postcard';

interface TravelerExpeditionModalProps {
  isOpen: boolean;
  mode: ExpeditionModalMode;
  story: TravelerExpeditionStoryState;
  initialRoute?: TravelerRouteId | null;
  onSelectRouteAndStart: (route: TravelerRouteId) => void;
  onToggleCompass: () => void;
  onSwitchToChooser: () => void;
  onClose: () => void;
}

export const TravelerExpeditionModal: React.FC<
  TravelerExpeditionModalProps
> = ({
  isOpen,
  mode,
  story,
  initialRoute,
  onSelectRouteAndStart,
  onToggleCompass,
  onSwitchToChooser,
  onClose,
}) => {
  const [selectedPostcard, setSelectedPostcard] = useState<TravelerRouteId>(
    initialRoute ?? story.route ?? story.completedRoutes[0] ?? 'mint_valley'
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeRouteMeta = TRAVELER_ROUTES[selectedPostcard];
  const day2Meta = getExpeditionDay2ChoiceMeta(story.day2Choice);
  const mochaRecipe = DRINK_RECIPES.traveler_mocha;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3C281C]/54 p-3 sm:p-4 sm:backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Глава 4: Дороги Котика-мандрівника"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            data-expedition-modal={mode}
            className="watercolor-card relative flex max-h-[90dvh] w-full max-w-[580px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#966A36] bg-[#FAF4E8] shadow-[0_22px_50px_rgba(48,26,12,0.4)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#D9B886] bg-gradient-to-r from-[#FFF3D8] via-[#F7E3BA] to-[#EAF5EC] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#7F5220]">
                  {mode === 'choose_route'
                    ? 'Глава 4 • Обери маршрут експедиції (3 дні)'
                    : `Листівки з мандрів (${story.completedRoutes.length}/3)`}
                </p>
                <h2 className="font-handwriting text-2xl sm:text-3xl leading-tight font-bold text-[#5A3E32]">
                  {mode === 'choose_route'
                    ? '🧭 Дороги Котика-мандрівника'
                    : activeRouteMeta.postcardTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрити вікно експедиції"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#CFA36B] bg-[#FFFDF8] text-sm font-bold text-[#6E4932] hover:bg-[#F5E4C8]"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="cozy-scroll flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3.5">
              {mode === 'choose_route' && (
                <>
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-[#DFC092] bg-[#FFFDF8] p-3 shadow-2xs">
                    <div className="flex h-18 w-18 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-[#E0C294] bg-[#FDF3DF]">
                      <AssetIllustration
                        src={CAFE_ASSETS.guests.mandrivnyk}
                        alt="Котик-мандрівник"
                        className="h-16 w-16"
                        imgClassName="h-full w-full object-contain object-bottom"
                        fallback={
                          <GuestCharacterSvg
                            guestId="mandrivnyk"
                            emotion="waiting"
                            className="h-full w-full"
                          />
                        }
                      />
                    </div>
                    <p className="text-xs sm:text-[13px] font-semibold leading-snug text-[#5A3E32]">
                      «Я збираюся в нову експедицію! Обери на карті, куди мені рушити — ти збереш дорожній пакунок, отримаєш листівку з дороги, а за 3 дні я привезу легендарне <strong>«Мокко мандрівника»</strong>, латунний компас і <strong>+{EXPEDITION_FINALE_BONUS_COINS} 🐟</strong>!»
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {TRAVELER_ROUTE_ORDER.map((rid) => {
                      const rm = TRAVELER_ROUTES[rid];
                      const done = story.completedRoutes.includes(rid);
                      return (
                        <button
                          key={rid}
                          type="button"
                          data-expedition-route={rid}
                          onClick={() => onSelectRouteAndStart(rid)}
                          style={{
                            backgroundImage: rm.cardBg,
                            borderColor: rm.cardBorder,
                          }}
                          className="flex items-center justify-between gap-3 rounded-2xl border-2 border-b-[3px] p-3 text-left shadow-xs transition-transform hover:scale-[1.01] active:translate-y-[1px]"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-lg leading-none">
                                {rm.icon}
                              </span>
                              <span className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
                                {rm.title}
                              </span>
                              {done && (
                                <span className="rounded-full bg-[#FFFDF8] px-2 py-0.2 text-[9.5px] font-bold text-[#24633B] border border-[#82B892]">
                                  Пройдено ✓
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-semibold text-[#664631]">
                              {rm.tagline}
                            </p>
                            <p className="text-[10px] font-bold text-[#7F5838]">
                              🎒 У дорогу: {rm.packSummary}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#8E6538] bg-[#FFFDF8] px-3 py-1 text-[11px] font-bold text-[#5A3918]">
                            Рушити →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {mode === 'postcard' && (
                <>
                  {story.completedRoutes.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {story.completedRoutes.map((rid) => {
                        const rm = TRAVELER_ROUTES[rid];
                        return (
                          <button
                            key={rid}
                            type="button"
                            onClick={() => setSelectedPostcard(rid)}
                            className={`rounded-full border-2 px-3 py-0.5 text-xs font-bold transition-colors ${
                              selectedPostcard === rid
                                ? 'border-[#8C6032] bg-[#FCECC8] text-[#53300E]'
                                : 'border-[#DFC6A2] bg-[#FFFDF8] text-[#7D583B]'
                            }`}
                          >
                            {rm.icon} {rm.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div
                    className="rounded-3xl border-2 p-4 shadow-sm space-y-2.5"
                    style={{
                      backgroundImage: activeRouteMeta.cardBg,
                      borderColor: activeRouteMeta.cardBorder,
                    }}
                  >
                    <div className="flex flex-col sm:flex-row items-center gap-3.5">
                      <div className="flex h-22 w-22 shrink-0 items-center justify-center rounded-2xl border-2 border-[#D4B07A] bg-[#FFFDF8] shadow-inner">
                        <DrinkPreviewSvg
                          drink={mochaRecipe.sampleDrink}
                          className="h-20 w-20"
                        />
                      </div>
                      <div className="min-w-0 space-y-1 text-center sm:text-left">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#B9853E] bg-[#FFFDF8] px-2.5 py-0.5 text-[10.5px] font-bold text-[#6B4010]">
                          🧭 Легендарний напій відкрито!
                        </span>
                        <h3 className="font-handwriting text-2xl leading-none font-bold text-[#5A3E32]">
                          {mochaRecipe.name}
                        </h3>
                        <p className="text-xs font-semibold leading-snug text-[#5A3E32]">
                          {activeRouteMeta.postcardMessage}
                        </p>
                        {day2Meta && (
                          <p className="text-[11px] font-bold text-[#7A4E24]">
                            ✨ Зустріч удома: {day2Meta.commemorativeLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {mochaRecipe.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-[#DFB87A] bg-[#FFF9EA] px-2.5 py-0.5 text-[11px] font-bold text-[#663F10]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DFC092] bg-[#FFFDF8] px-3.5 py-2.5">
                    <div className="text-xs font-bold text-[#5A3E32]">
                      🧭 Латунний компас мандрівника на стійці
                      <span className="block text-[10.5px] font-semibold text-[#845F43]">
                        Пам’ятний сувенір експедиції (+25 🐟 за «Мокко мандрівника»!)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onToggleCompass}
                      className={`min-h-[34px] shrink-0 rounded-full border-2 px-3 py-0.5 text-[11px] font-bold transition-colors ${
                        story.showCompass
                          ? 'border-[#5D9B73] bg-[#E3F5E9] text-[#1D5632]'
                          : 'border-[#CBB49B] bg-[#F5ECDF] text-[#78573E]'
                      }`}
                    >
                      {story.showCompass ? 'На стійці ✓' : 'Показати'}
                    </button>
                  </div>

                  {story.status !== 'active' &&
                    story.completedRoutes.length < 3 && (
                      <button
                        type="button"
                        onClick={onSwitchToChooser}
                        className="w-full min-h-[40px] rounded-2xl border-2 border-[#B37C3A] bg-gradient-to-b from-[#FFF3D4] to-[#F3D598] px-4 py-1.5 text-xs font-bold text-[#5A360E] hover:brightness-98"
                      >
                        🗺️ Відкрити новий маршрут ({story.completedRoutes.length}/3) →
                      </button>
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
