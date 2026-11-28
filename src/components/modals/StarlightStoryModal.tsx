import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect } from 'react';
import { CAFE_ASSETS } from '../../config/assets';
import { DRINK_RECIPES } from '../../data/recipes';
import {
  STARLIGHT_FINALE_BONUS_COINS,
  getStarlightDay1ChoiceMeta,
  getStarlightDay2ChoiceMeta,
} from '../../data/starlightStory';
import type { LunaStarlightStoryState } from '../../types/game';
import { AssetIllustration } from '../common/AssetIllustration';
import { DrinkPreviewSvg } from '../svg/DrinkVisualSvg';
import { GuestCharacterSvg } from '../svg/GuestCharacterSvg';

export type StarlightModalMode = 'intro' | 'keepsake';

interface StarlightStoryModalProps {
  isOpen: boolean;
  mode: StarlightModalMode;
  story: LunaStarlightStoryState;
  onStartStarlight: () => void;
  onToggleStarfall: () => void;
  onToggleTelescope: () => void;
  onClose: () => void;
}

export const StarlightStoryModal: React.FC<StarlightStoryModalProps> = ({
  isOpen,
  mode,
  story,
  onStartStarlight,
  onToggleStarfall,
  onToggleTelescope,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const day1Meta = getStarlightDay1ChoiceMeta(story.day1Choice);
  const day2Meta = getStarlightDay2ChoiceMeta(story.day2Choice);
  const starlightRecipe = DRINK_RECIPES.starlight_cocktail;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2244]/56 p-3 sm:p-4 sm:backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Глава 3: Зоряна ніч Лисички Луни"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            data-starlight-modal={mode}
            className="watercolor-card relative flex max-h-[90dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#7E64AE] bg-[#FAF4E8] shadow-[0_22px_50px_rgba(36,24,62,0.42)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#B39AD6] bg-gradient-to-r from-[#3A3166] via-[#514282] to-[#6B508C] px-4 py-3 sm:px-5 text-[#FFF9EC]">
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#F7DC8C]">
                  {mode === 'intro'
                    ? 'Глава 3 • Казка під зоряним небом (3 дні)'
                    : 'Зоряна ніч відбулася! • Пам’ятна листівка'}
                </p>
                <h2 className="font-handwriting text-2xl sm:text-3xl leading-tight font-bold">
                  {mode === 'intro'
                    ? '🌟 Зоряна ніч Лисички Луни'
                    : '✨ Вечір Зорепаду в «Мур-Лате»!'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрити вікно Зоряної ночі"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#C7B3E4] bg-[#FFFDF8] text-sm font-bold text-[#4D3678] hover:bg-[#EFE8FA]"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="cozy-scroll flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 space-y-3.5">
              {mode === 'intro' && (
                <>
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-[#C7B1E2] bg-[#FFFDF8] p-3.5 shadow-2xs">
                    <div className="flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-[#D4BEEB] bg-[#F5EDF8]">
                      <AssetIllustration
                        src={CAFE_ASSETS.guests.luna}
                        alt="Лисичка Луна"
                        className="h-18 w-18"
                        imgClassName="h-full w-full object-contain object-bottom"
                        fallback={
                          <GuestCharacterSvg
                            guestId="luna"
                            emotion="waiting"
                            className="h-full w-full"
                          />
                        }
                      />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-bold text-[#5E3E8C]">
                        🦊 Лисичка Луна ділиться мрією:
                      </p>
                      <p className="text-xs sm:text-[13px] font-semibold leading-snug text-[#5A3E32]">
                        «Над нашою кав’ярнею скоро пролетить справжній Зорепад! Допоможи мені запросити всіх друзів через теплі стаканчики «із собою», назвати головне сузір’я й зустріти зоряну ніч разом!»
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-bold text-[#533875]">
                    <div className="rounded-2xl border border-[#D7C4EC] bg-[#F8F3FD] p-2.5">
                      <span className="block text-sm mb-0.5">💌 День 1</span>
                      Підтримай Луну й збери перше запрошення «із собою»
                    </div>
                    <div className="rounded-2xl border border-[#D7C4EC] bg-[#F8F3FD] p-2.5">
                      <span className="block text-sm mb-0.5">🔭 День 2</span>
                      Назви сузір’я з Мією та прийми телескоп від Марселя
                    </div>
                    <div className="rounded-2xl border border-[#DFBE6E] bg-[#FFF6DC] p-2.5 text-[#663E0A]">
                      <span className="block text-sm mb-0.5">🌟 День 3</span>
                      Зорепад у вікні, «Зоряний коктейль» і +{STARLIGHT_FINALE_BONUS_COINS} 🐟!
                    </div>
                  </div>

                  <button
                    type="button"
                    data-starlight-action="start"
                    onClick={onStartStarlight}
                    className="w-full min-h-[46px] rounded-2xl border-2 border-[#64489B] border-b-4 bg-gradient-to-b from-[#9E82D6] to-[#7456B0] px-4 py-2.5 text-sm sm:text-base font-bold text-[#FFFDF8] shadow-[0_6px_16px_rgba(92,66,148,0.34)] transition-all hover:brightness-106 active:translate-y-[2px] active:border-b-2"
                  >
                    🌟 Почати Зоряну ніч із Луною!
                  </button>
                </>
              )}

              {mode === 'keepsake' && (
                <>
                  <div className="flex flex-col sm:flex-row items-center gap-3.5 rounded-3xl border-2 border-[#9B80C9] bg-gradient-to-br from-[#F4EEFD] via-[#FFFDF8] to-[#FFF6DF] p-4 shadow-sm">
                    <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[#C7B2E4] bg-[#FFFDF8] shadow-inner">
                      <DrinkPreviewSvg
                        drink={starlightRecipe.sampleDrink}
                        className="h-22 w-18"
                      />
                    </div>
                    <div className="min-w-0 space-y-1.5 text-center sm:text-left">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#8E70C2] bg-[#EFE8FA] px-2.5 py-0.5 text-[10.5px] font-bold text-[#4A2E75]">
                        🌟 Легендарний коктейль відкрито!
                      </span>
                      <h3 className="font-handwriting text-2xl leading-none font-bold text-[#5A3E32]">
                        {starlightRecipe.name}
                      </h3>
                      <p className="text-xs font-semibold leading-snug text-[#6E4A33]">
                        {day2Meta
                          ? `Усі друзі милувалися Зорепадом під вашим сузір’ям «${day2Meta.commemorativeLabel}»`
                          : 'Усі друзі зібралися біля вікна й загадали найтепліші бажання під падаючими зірками'}
                        {day1Meta ? ` завдяки ${day1Meta.commemorativeLabel}!` : '!'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {starlightRecipe.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-[#C6B0E3] bg-[#F7F2FC] px-2.5 py-0.5 text-[11px] font-bold text-[#4D3078]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Toggles: Starfall Window Sky + Brass Telescope Counter Souvenir */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#C8B2E2] bg-[#FFFDF8] px-3.5 py-2.5">
                      <div className="text-xs font-bold text-[#4B3273]">
                        ✨ Зоряне небо й Зорепад за вікном
                        <span className="block text-[10.5px] font-semibold text-[#7A5E9E]">
                          Вмикай чарівні падаючі зірочки у вікні кав’ярні коли захочеш!
                        </span>
                      </div>
                      <button
                        type="button"
                        data-starfall-toggle="true"
                        onClick={onToggleStarfall}
                        className={`min-h-[34px] shrink-0 rounded-full border-2 px-3 py-0.5 text-[11px] font-bold transition-colors ${
                          story.starfallEnabled
                            ? 'border-[#6A4CA3] bg-[#EAE1FA] text-[#3F246B]'
                            : 'border-[#CBB49B] bg-[#F5ECDF] text-[#78573E]'
                        }`}
                      >
                        {story.starfallEnabled ? 'Зорепад ON ✨' : 'Увімкнути ✨'}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DFC092] bg-[#FFFDF8] px-3.5 py-2.5">
                      <div className="text-xs font-bold text-[#5A3E32]">
                        🔭 Латунний телескоп Луни на стійці
                        <span className="block text-[10.5px] font-semibold text-[#845F43]">
                          Пам’ятний сувенір Зоряної ночі (+25 🐟 за коктейль!)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onToggleTelescope}
                        className={`min-h-[34px] shrink-0 rounded-full border-2 px-3 py-0.5 text-[11px] font-bold transition-colors ${
                          story.showTelescope
                            ? 'border-[#5D9B73] bg-[#E3F5E9] text-[#1D5632]'
                            : 'border-[#CBB49B] bg-[#F5ECDF] text-[#78573E]'
                        }`}
                      >
                        {story.showTelescope ? 'На стійці ✓' : 'Показати'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
