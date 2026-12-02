import React from 'react';
import { DRINK_RECIPES, PASTRY_RECIPES, PIZZA_TOPPINGS } from '../../data/recipes';
import type { VoiceClipId } from '../../data/voiceManifest';
import type {
  BlenderIngredientId,
  HotIngredientId,
  Order,
  PreparedDrink,
  PreparedPastry,
  TallGlassIngredientId,
} from '../../types/game';
import { PastrySvg } from '../svg/PastryVisualSvg';
import { IngredientIconSvg } from '../svg/UiIconsSvg';

interface PictureRecipeStripProps {
  order: Order;
  trayDrink: PreparedDrink | null;
  trayPastry: PreparedPastry | null;
  hotIngredients: Partial<Record<HotIngredientId, number>>;
  coldGlassMode: 'empty' | 'cocktail' | 'milkshake';
  cocktailIngredients: Partial<Record<TallGlassIngredientId, number>>;
  blenderIngredients: Partial<Record<BlenderIngredientId, number>>;
  whippedCream: boolean;
  selectedPastry: PreparedPastry | null;
  onSpeakClip?: (clipId: VoiceClipId) => void;
}

const PIZZA_EMOJI_MAP = Object.fromEntries(
  PIZZA_TOPPINGS.map((t) => [t.id, t.emoji])
) as Record<string, string>;

/**
 * Visual icon-only recipe cheat-sheet designed for 5-year-old non-readers («👶 Режим для Марійки»).
 * Displays every required ingredient/topping as a clickable picture that speaks its Ukrainian name
 * and lights up with a cheerful green ✓ checkmark as soon as the child adds it!
 */
export const PictureRecipeStrip: React.FC<PictureRecipeStripProps> = ({
  order,
  trayDrink,
  trayPastry,
  hotIngredients,
  coldGlassMode,
  cocktailIngredients,
  blenderIngredients,
  whippedCream,
  selectedPastry,
  onSpeakClip,
}) => {
  if (order.isTravelerGuest || order.drinkId === 'traveler_any') {
    return (
      <div
        data-picture-recipe="true"
        className="mt-1 flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-[#E3B55B] bg-[#FFF8E2] px-2.5 py-1 text-[11px] font-bold text-[#6E400C]"
      >
        <span>🎁</span>
        <span>Будь-що смачненьке: ☕ / 🍹 / 🥐 / 🍕 → 🛎️</span>
      </div>
    );
  }

  const drinkSpec =
    order.drinkId === 'secret_daily'
      ? order.secretDrink ?? null
      : DRINK_RECIPES[order.drinkId];

  const drinkItems: Array<{
    key: string;
    iconType?: string;
    emoji?: string;
    done: boolean;
    clip: VoiceClipId;
    label: string;
  }> = [];

  if (drinkSpec && !trayDrink) {
    if (drinkSpec.category === 'hot' && drinkSpec.hotIngredients) {
      for (const [id, rawNeed] of Object.entries(drinkSpec.hotIngredients) as [
        HotIngredientId,
        number,
      ][]) {
        const need = rawNeed ?? 0;
        const cur = hotIngredients[id] ?? 0;
        for (let i = 0; i < need; i++) {
          drinkItems.push({
            key: `hot-${id}-${i}`,
            iconType: id,
            done: cur > i,
            clip: `ing_${id}`,
            label: id,
          });
        }
      }
    } else if (drinkSpec.category === 'cocktail' && drinkSpec.cocktailIngredients) {
      for (const id of drinkSpec.cocktailIngredients) {
        drinkItems.push({
          key: `ck-${id}`,
          iconType: id,
          done: coldGlassMode === 'cocktail' && (cocktailIngredients[id] ?? 0) > 0,
          clip: `ing_${id}`,
          label: id,
        });
      }
    } else if (
      drinkSpec.category === 'milkshake' &&
      drinkSpec.milkshakeIngredients
    ) {
      for (const id of drinkSpec.milkshakeIngredients) {
        drinkItems.push({
          key: `ms-${id}`,
          iconType: id,
          done:
            coldGlassMode === 'milkshake' || (blenderIngredients[id] ?? 0) > 0,
          clip: `ing_${id}`,
          label: id,
        });
      }
      drinkItems.push({
        key: 'ms-blend',
        emoji: '🌀',
        done: coldGlassMode === 'milkshake',
        clip: 'act_blend',
        label: 'Збити',
      });
      if (drinkSpec.needsWhippedCream) {
        drinkItems.push({
          key: 'ms-cream',
          iconType: 'whippedCream',
          done: coldGlassMode === 'milkshake' && whippedCream,
          clip: 'ing_whippedCream',
          label: 'Вершки',
        });
      }
    }
  }

  const pastrySpec =
    order.isCombo && order.pastryId ? PASTRY_RECIPES[order.pastryId] : null;

  return (
    <div
      data-picture-recipe="true"
      className="mt-1 flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-[#E2BA74] bg-gradient-to-r from-[#FFFDF4] via-[#FFF6E1] to-[#FDF1F5] px-2 py-1 shadow-2xs"
    >
      {/* Drink Picture Recipe */}
      {trayDrink ? (
        <span className="inline-flex items-center gap-1 rounded-xl border border-[#6EA881] bg-[#E3F5E8] px-2 py-0.5 text-[11px] font-bold text-[#1D5531]">
          ✓ Напій на таці!
        </span>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5">
          {drinkItems.map((item, idx) => {
            const firstIncompleteIdx = drinkItems.findIndex((d) => !d.done);
            const isNextStep = idx === firstIncompleteIdx;
            return (
              <React.Fragment key={item.key}>
                {idx > 0 && (
                  <span className="text-xs font-bold text-[#B38B67]" aria-hidden="true">
                    +
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeakClip?.(item.clip);
                  }}
                  title="Натисни, щоб почути назву!"
                  className={`relative flex h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 items-center justify-center rounded-xl border-2 transition-transform hover:scale-105 active:scale-95 ${
                    item.done
                      ? 'border-[#5CA174] bg-[#E2F5E8]'
                      : isNextStep
                        ? 'border-[#D4871C] bg-[#FFF8DB] ring-2 ring-[#F5B438] scale-105 shadow-xs'
                        : 'border-[#DFBE94] bg-[#FFFDF8]'
                  }`}
                >
                  {item.iconType ? (
                    <IngredientIconSvg type={item.iconType} className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
                  ) : (
                    <span className="text-base sm:text-xl leading-none">{item.emoji}</span>
                  )}
                  {item.done && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#4B9B67] text-[9px] font-bold text-white shadow-xs">
                      ✓
                    </span>
                  )}
                </button>
              </React.Fragment>
            );
          })}
          {order.serviceMode === 'takeaway' && (
            <>
              <span className="text-[10px] font-bold text-[#B38B67]">→</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSpeakClip?.('ord_takeaway');
                }}
                title="Із собою зі стікером"
                className="flex h-7 items-center gap-0.5 rounded-xl border-2 border-[#D99B38] bg-[#FFF3CD] px-1.5 text-xs font-bold text-[#663B08]"
              >
                <span>🏃🥤</span>
              </button>
            </>
          )}
        </div>
      )}

      {/* Divider + Pastry/Pizza Picture Recipe */}
      {pastrySpec && (
        <>
          <span className="text-xs font-bold text-[#C79C72]" aria-hidden="true">
            |
          </span>
          {trayPastry ? (
            <span className="inline-flex items-center gap-1 rounded-xl border border-[#6EA881] bg-[#E3F5E8] px-2 py-0.5 text-[11px] font-bold text-[#1D5531]">
              ✓ Смаколик на таці!
            </span>
          ) : (
            <div className="flex flex-wrap items-center gap-1">
              {/* Target pastry silhouette preview */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSpeakClip?.(`base_${pastrySpec.expected.type}`);
                }}
                title={pastrySpec.name}
                className={`relative flex h-7 sm:h-8 items-center justify-center rounded-xl border-2 px-1 transition-transform hover:scale-105 ${
                  selectedPastry?.type === pastrySpec.expected.type
                    ? 'border-[#5CA174] bg-[#E2F5E8]'
                    : 'border-[#E6B5C4] bg-[#FFFDF8]'
                }`}
              >
                <PastrySvg
                  pastry={pastrySpec.expected}
                  showPlate={false}
                  className="h-6 w-8"
                />
              </button>

              {/* Croissant warm oven icon */}
              {pastrySpec.expected.type === 'croissant' &&
                pastrySpec.expected.warmed && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakClip?.('act_warm');
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-xl border-2 text-sm ${
                      selectedPastry?.type === 'croissant' && selectedPastry.warmed
                        ? 'border-[#5CA174] bg-[#E2F5E8]'
                        : 'border-[#DF9E54] bg-[#FFF1D6]'
                    }`}
                  >
                    🔥
                  </button>
                )}

              {/* Donut glaze & sprinkles icons */}
              {pastrySpec.expected.type === 'donut' && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (pastrySpec.expected.type === 'donut' && pastrySpec.expected.glaze !== 'none') {
                        onSpeakClip?.(`glaze_${pastrySpec.expected.glaze}`);
                      }
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-xl border-2 ${
                      selectedPastry?.type === 'donut' &&
                      selectedPastry.glaze === pastrySpec.expected.glaze
                        ? 'border-[#5CA174] bg-[#E2F5E8]'
                        : 'border-[#E4B3C3] bg-[#FFFDF8]'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-[#5A3E32]/40"
                      style={{
                        backgroundColor:
                          pastrySpec.expected.glaze === 'pink'
                            ? '#F59DB6'
                            : pastrySpec.expected.glaze === 'caramel'
                              ? '#DF9336'
                              : '#6F3D22',
                      }}
                    />
                  </button>
                  {pastrySpec.expected.sprinkles && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeakClip?.('glaze_sprinkles');
                      }}
                      className={`flex h-7 w-7 items-center justify-center rounded-xl border-2 text-sm ${
                        selectedPastry?.type === 'donut' && selectedPastry.sprinkles
                          ? 'border-[#5CA174] bg-[#E2F5E8]'
                          : 'border-[#DFBA64] bg-[#FFF8DB]'
                      }`}
                    >
                      ✨
                    </button>
                  )}
                </>
              )}

              {/* Waffle topping icon */}
              {pastrySpec.expected.type === 'waffle' && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (pastrySpec.expected.type === 'waffle') {
                      onSpeakClip?.(`waffle_${pastrySpec.expected.topping}`);
                    }
                  }}
                  className={`flex h-7 w-7 items-center justify-center rounded-xl border-2 text-sm ${
                    selectedPastry?.type === 'waffle' &&
                    selectedPastry.topping === pastrySpec.expected.topping
                      ? 'border-[#5CA174] bg-[#E2F5E8]'
                      : 'border-[#DFBA64] bg-[#FFF8DB]'
                  }`}
                >
                  {pastrySpec.expected.topping === 'honey'
                    ? '🍯'
                    : pastrySpec.expected.topping === 'berry'
                      ? '🍓'
                      : '🍫'}
                </button>
              )}

              {/* Pizza toppings + bake oven icons */}
              {pastrySpec.expected.type === 'pizza' && (
                <>
                  {pastrySpec.expected.toppings.map((t) => {
                    const hasT =
                      selectedPastry?.type === 'pizza' &&
                      selectedPastry.toppings.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeakClip?.(`pizza_${t}`);
                        }}
                        className={`relative flex h-7 w-7 items-center justify-center rounded-xl border-2 text-sm ${
                          hasT
                            ? 'border-[#5CA174] bg-[#E2F5E8]'
                            : 'border-[#DFB484] bg-[#FFFDF8]'
                        }`}
                      >
                        <span>{PIZZA_EMOJI_MAP[t]}</span>
                        {hasT && (
                          <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#4B9B67] text-[7px] font-bold text-white">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeakClip?.('act_bake');
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-xl border-2 text-sm ${
                      selectedPastry?.type === 'pizza' && selectedPastry.baked
                        ? 'border-[#5CA174] bg-[#E2F5E8]'
                        : 'border-[#DF9E54] bg-[#FFF1D6]'
                    }`}
                  >
                    🔥
                  </button>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
