import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import {
  CUSTOM_FRIEND_ACCESSORIES,
  CUSTOM_FRIEND_DRINK_CHOICES,
  CUSTOM_FRIEND_PALETTES,
  CUSTOM_FRIEND_PASTRY_CHOICES,
  CUSTOM_FRIEND_SPECIES,
  CUSTOM_FRIEND_SUGGESTED_NAMES,
  DEFAULT_CUSTOM_FRIEND_DRAFT,
} from '../../data/customFriend';
import { sound } from '../../services/sound';
import type { CustomFriendProfile } from '../../types/game';
import { CustomFriendAvatarSvg } from '../svg/CustomFriendAvatarSvg';

interface CustomFriendModalProps {
  isOpen: boolean;
  existingFriend: CustomFriendProfile | null;
  onSave: (profile: CustomFriendProfile) => void;
  onClose: () => void;
}

export const CustomFriendModal: React.FC<CustomFriendModalProps> = (props) => {
  return (
    <AnimatePresence>
      {props.isOpen && <CustomFriendModalInner {...props} />}
    </AnimatePresence>
  );
};

const CustomFriendModalInner: React.FC<CustomFriendModalProps> = ({
  existingFriend,
  onSave,
  onClose,
}) => {
  const [draft, setDraft] = useState<CustomFriendProfile>(() =>
    existingFriend
      ? { ...existingFriend, enabled: true }
      : { ...DEFAULT_CUSTOM_FRIEND_DRAFT }
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = () => {
    const cleanName = draft.name.trim().slice(0, 22) || 'Зефірка';
    sound.playBestFriendFanfare();
    onSave({
      ...draft,
      enabled: true,
      name: cleanName,
    });
  };

  return (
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
        aria-label="Майстерня: Створи свого друга"
        data-custom-friend-modal="true"
        className="watercolor-card relative flex max-h-[92dvh] w-full max-w-[660px] flex-col overflow-hidden rounded-3xl border-[3px] border-[#C98DA8] bg-[#FAF4E8] shadow-[0_22px_52px_rgba(62,32,48,0.4)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-[#E9C9D6] bg-gradient-to-r from-[#FDF0F5] via-[#FFF6E6] to-[#EEF8F2] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9A4B6C]">
              Твій власний гість у «Мур-Лате»!
            </p>
            <h2 className="font-handwriting text-2xl sm:text-3xl leading-tight font-bold text-[#5A3E32]">
              🎨 Створи свого друга
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити майстерню друга"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#DFB0C2] bg-[#FFFDF8] text-sm font-bold text-[#7C3B54] hover:bg-[#FCE6EE]"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="cozy-scroll flex-1 overflow-y-auto px-3.5 py-3 sm:px-5 space-y-3.5">
          {/* Live Character Stage + Name Input */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 rounded-3xl border-2 border-[#E2C2CF] bg-gradient-to-br from-[#FFFDF9] via-[#FFF6EA] to-[#FDF0F5] p-3">
            <motion.div
              key={`${draft.species}-${draft.furColor}-${draft.accessory}`}
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex h-36 w-32 sm:h-40 sm:w-36 shrink-0 items-end justify-center rounded-2xl border-2 border-[#E7C9D6] bg-[#FFFDF8] p-1.5 shadow-inner"
            >
              <CustomFriendAvatarSvg
                profile={draft}
                emotion="happy"
                className="h-full w-full"
              />
            </motion.div>

            <div className="w-full min-w-0 flex-1 space-y-2">
              <label className="block">
                <span className="font-handwriting text-xl font-bold text-[#5A3E32]">
                  ✏️ Як звати твого друга?
                </span>
                <input
                  type="text"
                  data-custom-friend-name="true"
                  maxLength={22}
                  value={draft.name}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Наприклад: Зефірка"
                  className="mt-1 w-full rounded-2xl border-2 border-[#D9B6C4] bg-[#FFFDF9] px-3 py-1.5 text-sm font-bold text-[#5A3E32] focus:border-[#C97396] focus:outline-none"
                />
              </label>

              {/* One-tap fun name ideas for young players */}
              <div className="flex flex-wrap gap-1">
                {CUSTOM_FRIEND_SUGGESTED_NAMES.map((suggested) => (
                  <button
                    key={suggested}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setDraft((prev) => ({ ...prev, name: suggested }));
                    }}
                    className={`rounded-full border px-2 py-0.5 text-[10.5px] font-bold transition-colors ${
                      draft.name === suggested
                        ? 'border-[#C97396] bg-[#FCE2EC] text-[#7D2245]'
                        : 'border-[#DFC6B2] bg-[#FFF8EB] text-[#78533A] hover:bg-[#FCEFD8]'
                    }`}
                  >
                    {suggested}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 1. Species Picker */}
          <div className="space-y-1.5">
            <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
              🐾 1. Обери звірятко:
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {CUSTOM_FRIEND_SPECIES.map((sp) => {
                const active = draft.species === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    data-custom-species={sp.id}
                    onClick={() => {
                      sound.playPop();
                      setDraft((prev) => ({ ...prev, species: sp.id }));
                    }}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-1.5 text-center transition-all ${
                      active
                        ? 'border-[#C87496] bg-[#FCE3ED] text-[#782042] shadow-xs scale-[1.02]'
                        : 'border-[#DFC6AC] bg-[#FFFDF8] text-[#6E4A34] hover:bg-[#FAF0DF]'
                    }`}
                  >
                    <span className="text-xl leading-none">{sp.emoji}</span>
                    <span className="mt-0.5 text-[10.5px] font-bold">
                      {sp.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Fur Color Palette */}
          <div className="space-y-1.5">
            <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
              🎨 2. Колір шерстки:
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {CUSTOM_FRIEND_PALETTES.map((pal) => {
                const active = draft.furColor === pal.furColor;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setDraft((prev) => ({
                        ...prev,
                        furColor: pal.furColor,
                        earAccentColor: pal.earAccentColor,
                      }));
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[11px] font-bold transition-all ${
                      active
                        ? 'border-[#5A3E32] bg-[#FFF4DC] text-[#4C2E12] shadow-xs scale-[1.03]'
                        : 'border-[#DFC8AF] bg-[#FFFDF8] text-[#755138] hover:bg-[#FAF0DF]'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-[#6E4A34]"
                      style={{ backgroundColor: pal.furColor }}
                    />
                    <span>{pal.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Cute Accessory */}
          <div className="space-y-1.5">
            <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
              🎀 3. Улюблена прикраса:
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {CUSTOM_FRIEND_ACCESSORIES.map((acc) => {
                const active = draft.accessory === acc.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    data-custom-accessory={acc.id}
                    onClick={() => {
                      sound.playPop();
                      setDraft((prev) => ({ ...prev, accessory: acc.id }));
                    }}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-1.5 text-center transition-all ${
                      active
                        ? 'border-[#C87496] bg-[#FCE3ED] text-[#782042] shadow-xs'
                        : 'border-[#DFC6AC] bg-[#FFFDF8] text-[#6E4A34] hover:bg-[#FAF0DF]'
                    }`}
                  >
                    <span className="text-lg leading-none">{acc.emoji}</span>
                    <span className="mt-0.5 text-[10px] font-bold">
                      {acc.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Favorite Drink & Pastry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
                ☕ 4. Улюблений напій:
              </h3>
              <div className="flex flex-wrap gap-1">
                {CUSTOM_FRIEND_DRINK_CHOICES.map((d) => {
                  const active = draft.favoriteDrinkId === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        sound.playPop();
                        setDraft((prev) => ({ ...prev, favoriteDrinkId: d.id }));
                      }}
                      className={`rounded-xl border px-2 py-1 text-[10.5px] font-bold transition-colors ${
                        active
                          ? 'border-[#C48B36] bg-[#FFF0BE] text-[#5C3508]'
                          : 'border-[#E0C7AA] bg-[#FFFDF8] text-[#704C32] hover:bg-[#FAF0DF]'
                      }`}
                    >
                      {d.emoji} {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-handwriting text-xl leading-none font-bold text-[#5A3E32]">
                🥐 5. Улюблений смаколик:
              </h3>
              <div className="flex flex-wrap gap-1">
                {CUSTOM_FRIEND_PASTRY_CHOICES.map((p) => {
                  const active = draft.favoritePastryId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        sound.playPop();
                        setDraft((prev) => ({ ...prev, favoritePastryId: p.id }));
                      }}
                      className={`rounded-xl border px-2 py-1 text-[10.5px] font-bold transition-colors ${
                        active
                          ? 'border-[#C87496] bg-[#FCE3ED] text-[#782042]'
                          : 'border-[#E0C7AA] bg-[#FFFDF8] text-[#704C32] hover:bg-[#FAF0DF]'
                      }`}
                    >
                      {p.emoji} {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Save CTA */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t-2 border-[#E9C9D6] bg-[#FFF8F1] px-4 py-2.5 sm:px-5">
          <span className="text-[10.5px] sm:text-xs font-bold text-[#7D563B]">
            ✨ Друг завітає у кав’ярню вже наступним гостем!
          </span>
          <motion.button
            type="button"
            data-custom-friend-save="true"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleSubmit}
            className="min-h-[40px] shrink-0 rounded-2xl border-2 border-[#3E7E57] border-b-4 bg-gradient-to-b from-[#BCE4C8] to-[#87C69C] px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#164A2B] shadow-sm"
          >
            💖 Запросити в кав’ярню!
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
