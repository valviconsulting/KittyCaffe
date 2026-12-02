import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import {
  VOICE_CLIP_MANIFEST,
  VOICE_CLIP_TEXT,
} from '../src/data/voiceManifest.ts';
import {
  buildGuidedHintVoiceClips,
  buildOrderVoiceClips,
} from '../src/services/voice.ts';
import {
  BIRTHDAY_FINALE_BONUS_COINS,
  BIRTHDAY_THEMES,
  BIRTHDAY_THEME_ORDER,
} from '../src/data/birthdayStory.ts';
import {
  DAY_EVENING_BONUS_COINS,
  DAY_GUEST_TARGET,
  getThemeForDayNumber,
} from '../src/data/days.ts';
import {
  BEST_FRIEND_THRESHOLD,
  GUESTS,
  HONORARY_GUEST_IDS,
  REGULAR_GUEST_IDS,
  buildOrderGreeting,
  buildOrderPraise,
  createEmptyVarietyMemory,
  generateOrder,
  isBestFriend,
  recordOrderInVarietyMemory,
} from '../src/data/guests.ts';
import {
  GUEST_GREETING_POOLS,
  GUEST_PRAISE_POOLS,
} from '../src/data/dialogues.ts';
import { DEFAULT_CAFE_LETTERS } from '../src/data/letters.ts';
import {
  DRINK_RECIPES,
  PASTRY_RECIPES,
  PIZZA_TOPPINGS,
  RECIPE_BOOK_PASTRY_CARDS,
  canDoLatteArt,
  describePreparedPastry,
  getVisibleHotIngredients,
  isPizzaRecipeId,
  secretDrinkHasCaffeine,
  secretDrinkHasEspresso,
  validateOrder,
} from '../src/data/recipes.ts';
import {
  CAFE_DECOR_ITEMS,
  MARZIPAN_WARDROBE,
  UNLOCKABLE_RECIPES,
} from '../src/data/shop.ts';
import {
  BASE_STICKER_CATALOG,
  RARE_STICKER_CATALOG,
  RARE_STICKER_ORDER,
} from '../src/data/stickers.ts';
import {
  CURRENT_SAVE_VERSION,
  DEFAULT_SAVE_STATE,
  MAX_WALL_ART_DATA_URL_LENGTH,
  exportSaveJson,
  importSaveJson,
  parseAndSanitizeSave,
  sanitizeSecretDrink,
  sanitizeWallArt,
} from '../src/services/storage.ts';
import {
  advanceBirthdayStageOnNextMorning,
  createInitialBirthdayStoryState,
  getActiveBirthdayDecor,
  getBirthdayOrderRoleForSlot,
  markBirthdayStoryOrderServed,
  settleBirthdayChapterAtEvening,
  startBirthdayChapter,
} from '../src/utils/birthdayStory.ts';
import {
  advanceToNextDay,
  completeDayIntoEvening,
  createFreshDayProgress,
  isDayTargetReached,
  isLateAfternoon,
  recordServedGuestInDay,
} from '../src/utils/dayDirector.ts';
import {
  getUnlockedLetters,
  getUnreadLettersCount,
  sanitizeLettersCatalog,
} from '../src/utils/letters.ts';
import { computeGuidedHint } from '../src/utils/guidedHints.ts';
import {
  MARZIPAN_PURR_PHRASES,
  getMarzipanPurrPhrase,
  resolveCafeLightingMood,
} from '../src/utils/atmosphere.ts';
import {
  GARDEN_HARVEST_COINS,
  countRipeGardenPlants,
  createInitialGardenState,
  harvestGardenPlant,
  nurtureGardenOnServe,
  waterGardenPlant,
} from '../src/utils/garden.ts';
import { DEFAULT_CUSTOM_FRIEND_DRAFT } from '../src/data/customFriend.ts';
import {
  MARZIPAN_GIFT_BOX_COINS,
  MARZIPAN_JOY_MAX,
  advanceMarzipanJoy,
  getMarzipanCounterBubble,
  resolveMarzipanPose,
} from '../src/utils/marzipanLife.ts';
import {
  FRIENDSHIP_MOMENTS,
  FRIENDSHIP_MOMENT_ORDER,
  MOOD_RIDDLES,
  buildAmbientObservation,
} from '../src/data/livingFriendship.ts';
import {
  completeReceivedFriendGift,
  createInitialLivingFriendshipState,
  recordSentFriendGift,
  recordSolvedMoodRiddle,
  resolveNextLivingEvent,
} from '../src/utils/livingFriendship.ts';
import {
  EXPEDITION_FINALE_BONUS_COINS,
  TRAVELER_ROUTES,
} from '../src/data/travelerExpedition.ts';
import {
  advanceExpeditionStageOnNextMorning,
  createInitialExpeditionStoryState,
  getExpeditionOrderRoleForSlot,
  isTravelerMochaUnlocked,
  markExpeditionStepServed,
  recordExpeditionDay2Choice,
  settleExpeditionAtEvening,
  startExpeditionChapter,
} from '../src/utils/travelerExpedition.ts';
import {
  MYSTERY_CLUES,
  MYSTERY_FINALE_BONUS_COINS,
} from '../src/data/recipeMystery.ts';
import { STARLIGHT_FINALE_BONUS_COINS } from '../src/data/starlightStory.ts';
import {
  advanceStarlightStageOnNextMorning,
  createInitialStarlightStoryState,
  getStarlightOrderRoleForSlot,
  isStarfallActiveInWindow,
  isStarlightCocktailUnlocked,
  markStarlightStepServed,
  recordStarlightDay1Choice,
  recordStarlightDay2Choice,
  settleStarlightAtEvening,
  startStarlightChapter,
} from '../src/utils/starlightStory.ts';
import {
  advanceMysteryStageOnNextMorning,
  createInitialRecipeMysteryState,
  getMysteryOrderRoleForSlot,
  isGoldenCocoaUnlocked,
  markMysteryStepServed,
  recordMysteryDay1Choice,
  recordMysteryDay2Choice,
  settleRecipeMysteryAtEvening,
  startRecipeMysteryChapter,
} from '../src/utils/recipeMystery.ts';
import {
  MILK_POUR_DURATION_PER_PORTION_MS,
  MILK_POUR_HOLD_THRESHOLD_MS,
  MILK_POUR_NOTCH_MS,
  advanceMilkPour,
  resolveMilkPourRelease,
} from '../src/utils/milkPour.ts';
import type { SecretDrinkRecipe } from '../src/types/game.ts';

// 1. Hot ingredients: 7 base slots, 8th slot unlocks Matcha without adding a 3rd row
assert.equal(getVisibleHotIngredients([]).length, 7);
assert.equal(getVisibleHotIngredients(['matcha_latte']).length, 8);
assert.equal(getVisibleHotIngredients(['matcha_latte'])[7].id, 'matcha');

// 2. Order-independent hot drink validation & Latte Art eligibility
assert.equal(canDoLatteArt({ espresso: 1 }), false);
assert.equal(canDoLatteArt({ foam: 1 }), true);
assert.equal(canDoLatteArt({ warmMilk: 1, cocoa: 1 }), true);
assert.equal(canDoLatteArt({ warmMilk: 2, espresso: 1 }), true);
assert.equal(canDoLatteArt({ warmMilk: 1, matcha: 1 }), true);

// 3. Family opening order (Anyutka #1 -> Mariyka #2 -> random #3+) & Puff no-espresso Easter egg
const firstVisitor = generateOrder(1, 'sunny');
assert.equal(firstVisitor.guestId, 'anyutka');
assert.equal(firstVisitor.isHonoraryGuest, true);
assert.equal(firstVisitor.drinkId, 'cocoa_marshmallow');

const secondVisitor = generateOrder(2, 'sunny', firstVisitor.guestId);
assert.equal(secondVisitor.guestId, 'mariyka');
assert.equal(secondVisitor.isHonoraryGuest, true);
assert.equal(secondVisitor.drinkId, 'vanilla_milk_cloud');

const thirdVisitor = generateOrder(3, 'sunny', secondVisitor.guestId);
assert.ok(REGULAR_GUEST_IDS.includes(thirdVisitor.guestId as (typeof REGULAR_GUEST_IDS)[number]));

const puhOrder = {
  id: 1,
  guestId: 'puh' as const,
  drinkId: 'cocoa_marshmallow' as const,
  isCombo: false,
  weatherAtArrival: 'sunny' as const,
  serviceMode: 'dine-in' as const,
};
const puhEspressoCheck = validateOrder(
  puhOrder,
  { category: 'hot', ingredients: { espresso: 1 } },
  null
);
assert.equal(puhEspressoCheck.ok, false);
assert.equal(puhEspressoCheck.isPuhCoffeeReject, true);

const espressoSecret: SecretDrinkRecipe = {
  name: 'Кавова Казка',
  icon: '⭐',
  accentColor: '#E8A84C',
  category: 'hot',
  hotIngredients: { espresso: 1, warmMilk: 1 },
};
assert.equal(secretDrinkHasEspresso(espressoSecret), true);
for (let i = 0; i < 25; i++) {
  const secretOrder = generateOrder(10 + i, 'rainy', undefined, {
    secretDrink: espressoSecret,
    forceSecretDrink: true,
  });
  assert.notEqual(secretOrder.guestId, 'puh');
}

// 4. Take-away packaging enforcement
const takeawayOrder = generateOrder(4, 'sunny');
assert.equal(takeawayOrder.serviceMode, 'takeaway');
const takeawayDrinkSample =
  DRINK_RECIPES[takeawayOrder.drinkId as keyof typeof DRINK_RECIPES].sampleDrink;
const takeawayPastrySample = takeawayOrder.pastryId
  ? PASTRY_RECIPES[takeawayOrder.pastryId].expected
  : null;
const unpackedRes = validateOrder(
  takeawayOrder,
  takeawayDrinkSample,
  takeawayPastrySample
);
assert.equal(unpackedRes.ok, false);
const packedRes = validateOrder(
  takeawayOrder,
  {
    ...takeawayDrinkSample,
    takeaway: { stickers: [], wishText: 'Гарного дня!' },
  },
  takeawayPastrySample
);
assert.equal(packedRes.ok, true);

// 5. Unlockable Matcha-Latte & Carrot Cake recipes
const matchaOrder = generateOrder(9, 'rainy', 'puh', {
  unlockedRecipes: ['matcha_latte'],
  forceUnlockedRecipe: 'matcha_latte',
});
assert.equal(matchaOrder.drinkId, 'matcha_latte');
assert.ok(buildOrderGreeting(matchaOrder, 'Матча-Лате', 'rainy').includes('Матча-Лате'));
assert.equal(
  validateOrder(
    matchaOrder,
    { category: 'hot', ingredients: { foam: 1, matcha: 1, warmMilk: 1 } },
    null
  ).ok,
  true
);

const carrotOrder = generateOrder(10, 'sunny', 'persyk', {
  unlockedRecipes: ['carrot_cake'],
  forceUnlockedRecipe: 'carrot_cake',
});
assert.equal(carrotOrder.pastryId, 'carrot_cake');
assert.equal(carrotOrder.guestId, 'miya');
assert.ok(buildOrderGreeting(carrotOrder, 'Дитячий Мохіто', 'sunny').includes('Морквяним кексом'));
assert.equal(
  validateOrder(
    carrotOrder,
    DRINK_RECIPES[carrotOrder.drinkId as keyof typeof DRINK_RECIPES].sampleDrink,
    PASTRY_RECIPES.carrot_cake.expected
  ).ok,
  true
);

// 6. Special Traveler Cat cadence (#8, #14, #20...) & kindness mechanic
const traveler8 = generateOrder(8, 'snowy', 'puh');
assert.equal(traveler8.guestId, 'mandrivnyk');
assert.equal(traveler8.isTravelerGuest, true);
assert.ok(buildOrderGreeting(traveler8, '', 'snowy').includes('просто так'));
assert.equal(validateOrder(traveler8, null, null).ok, false);
assert.equal(
  validateOrder(traveler8, { category: 'hot', ingredients: { espresso: 1 } }, null).ok,
  true
);
assert.equal(validateOrder(traveler8, null, { type: 'cookie' }).ok, true);

// 7. Catalogs & Best Friend threshold
assert.equal(MARZIPAN_WARDROBE.length, 9);
assert.equal(CAFE_DECOR_ITEMS.length, 6);
assert.equal(UNLOCKABLE_RECIPES.length, 2);
assert.equal(BASE_STICKER_CATALOG.length, 7);
assert.equal(RARE_STICKER_CATALOG.length, 5);
assert.equal(RARE_STICKER_ORDER.length, 5);
assert.equal(GUESTS.mandrivnyk.isTraveler, true);
assert.equal(BEST_FRIEND_THRESHOLD, 3);
assert.equal(isBestFriend({ puh: 2 }, 'puh'), false);
assert.equal(isBestFriend({ puh: 3 }, 'puh'), true);
assert.equal(isBestFriend({ mandrivnyk: 5 }, 'mandrivnyk'), false);

// 8. SOL-003: Puff caffeine consistency (espresso AND matcha blocked; cocoa allowed!)
const puhMatchaCheck = validateOrder(
  puhOrder,
  { category: 'hot', ingredients: { matcha: 1, warmMilk: 1 } },
  null
);
assert.equal(puhMatchaCheck.ok, false);
assert.equal(puhMatchaCheck.isPuhCoffeeReject, true);
assert.ok(puhMatchaCheck.feedback.includes('матча'));

const matchaSecret: SecretDrinkRecipe = {
  name: 'Зелена Хмаринка',
  icon: '✨',
  accentColor: '#6FB58A',
  category: 'hot',
  hotIngredients: { matcha: 1, warmMilk: 1 },
};
assert.equal(secretDrinkHasCaffeine(matchaSecret), true);
for (let i = 0; i < 25; i++) {
  const secretOrder = generateOrder(20 + i, 'sunny', undefined, {
    secretDrink: matchaSecret,
    forceSecretDrink: true,
    unlockedRecipes: ['matcha_latte'],
  });
  assert.notEqual(secretOrder.guestId, 'puh');
}

// 9. SOL-001 & SOL-003: Storage sanitization, locked-ingredient filtering, migration & export/import
// Locked matcha secret drink is dropped cleanly if matcha_latte isn't unlocked
assert.equal(sanitizeSecretDrink(matchaSecret, []), null);
assert.ok(sanitizeSecretDrink(matchaSecret, ['matcha_latte']) !== null);

// Future unknown version must NOT be silently overwritten/downgraded
const futureRes = parseAndSanitizeSave({ version: 99, coins: 999 });
assert.equal(futureRes.ok, false);
if (!futureRes.ok) assert.equal(futureRes.reason, 'newer_version');

// v1 legacy migration preserves coins & friendship safely
const legacyV1 = parseAndSanitizeSave({
  version: 1,
  coins: 120,
  servedCount: 5,
  weather: 'rainy',
  friendship: { puh: 2, invalid_guest: 99 },
});
assert.equal(legacyV1.ok, true);
if (legacyV1.ok) {
  assert.equal(legacyV1.migrated, true);
  assert.equal(legacyV1.state.version, CURRENT_SAVE_VERSION);
  assert.equal(legacyV1.state.coins, 120);
  assert.equal(legacyV1.state.friendship.puh, 2);
  // 5 served guests -> seamlessly lands on Day 2 open
  assert.equal(legacyV1.state.dayProgress.dayNumber, 2);
  assert.equal(legacyV1.state.dayProgress.phase, 'open');
}

// Export / Import round-trip + invalid file rejection
const exported = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 245,
  servedCount: 11,
  unlockedRecipes: ['matcha_latte'],
  secretDrink: matchaSecret,
  unlockedRareStickers: ['mushroom', 'pinecone'],
});
const importedOk = importSaveJson(exported);
assert.equal(importedOk.ok, true);
if (importedOk.ok) {
  assert.equal(importedOk.state.coins, 245);
  assert.equal(importedOk.state.secretDrink?.name, 'Зелена Хмаринка');
  assert.deepEqual(importedOk.state.unlockedRareStickers, ['mushroom', 'pinecone']);
}

const importedBadJson = importSaveJson('{not valid json');
assert.equal(importedBadJson.ok, false);
const importedWrongObj = importSaveJson(JSON.stringify({ hello: 'world' }));
assert.equal(importedWrongObj.ok, false);

// 10. Step 03: Tactile milk-pouring physics (hold with ×1 notch + zero-hold quick tap)
// Quick tap (< 140ms) always adds +1 portion cleanly, clamped to 2
assert.equal(resolveMilkPourRelease(0, 0, MILK_POUR_HOLD_THRESHOLD_MS - 20), 1);
assert.equal(resolveMilkPourRelease(1, 1, 50), 2);
assert.equal(resolveMilkPourRelease(2, 2, 50), 2);

// Continuous hold from 0 crosses ×1, triggers milestone 1 and engages magnetic notch
let pourState = { level: 0, notchRemainingMs: 0, committedCount: 0 };
let hit1 = false;
let hit2 = false;
let elapsed = 0;
while (elapsed < MILK_POUR_DURATION_PER_PORTION_MS + 80 && !hit1) {
  const step = advanceMilkPour(pourState, 50);
  pourState = step.next;
  elapsed += 50;
  if (step.milestoneReached === 1) hit1 = true;
}
assert.equal(hit1, true);
assert.equal(pourState.level, 1);
assert.equal(pourState.committedCount, 1);
assert.equal(pourState.notchRemainingMs, MILK_POUR_NOTCH_MS);

// Holding during notch stays gracefully right at 1.0 (easy to release for Cappuccino!)
const duringNotch = advanceMilkPour(pourState, 100);
assert.equal(duringNotch.next.level, 1);
assert.equal(resolveMilkPourRelease(0, 1.15, 950), 1);
assert.equal(resolveMilkPourRelease(0, 1.35, 1100), 2);

// Continuing hold past notch reaches ×2 cleanly without overflowing
let completed = false;
for (let i = 0; i < 40 && !completed; i++) {
  const step = advanceMilkPour(pourState, 50);
  pourState = step.next;
  if (step.milestoneReached === 2) hit2 = true;
  completed = step.completed;
}
assert.equal(hit2, true);
assert.equal(completed, true);
assert.equal(pourState.level, 2);
assert.equal(pourState.committedCount, 2);

// 11. Step 04: Minimal Day Director — 5-guest day lifecycle, idempotent evening bonus & v4 persistence
let day = createFreshDayProgress(1, 'open');
assert.equal(day.dayNumber, 1);
assert.equal(day.themeId, getThemeForDayNumber(1).id);
assert.equal(isDayTargetReached(day), false);
assert.equal(isLateAfternoon(day), false);

const sampleGuests: Array<'puh' | 'persyk' | 'luna' | 'marsel' | 'sofiya'> = [
  'puh',
  'persyk',
  'luna',
  'marsel',
  'sofiya',
];
for (let i = 0; i < DAY_GUEST_TARGET; i++) {
  day = recordServedGuestInDay(day, {
    guestId: sampleGuests[i],
    coinsEarned: 15,
    hasLatteArt: i === 2,
    hasTakeaway: i === 3,
    isTraveler: false,
    becameBestFriend: i === 4,
  });
  if (i === 3) {
    assert.equal(isLateAfternoon(day), true);
    assert.equal(isDayTargetReached(day), false);
  }
}
assert.equal(isDayTargetReached(day), true);
assert.equal(day.guestsServedToday.length, DAY_GUEST_TARGET);
assert.equal(day.coinsEarnedToday, 75);
assert.equal(day.latteArtToday, 1);
assert.equal(day.takeawayToday, 1);

// First evening settlement awards +20 fish & writes 1 diary entry
const evening1 = completeDayIntoEvening(day, [], 'sunny');
assert.equal(evening1.bonusCoins, DAY_EVENING_BONUS_COINS);
assert.equal(evening1.nextDay.phase, 'evening');
assert.equal(evening1.nextDay.eveningBonusClaimed, true);
assert.equal(evening1.nextDay.eveningEntryRecorded, true);
assert.equal(evening1.nextHistory.length, 1);
assert.equal(evening1.nextHistory[0].coinsEarned, 75 + DAY_EVENING_BONUS_COINS);
assert.ok(evening1.nextHistory[0].highlight.includes('Сова Софія'));

// Calling completeDayIntoEvening again (e.g. after page reload) MUST be 100% idempotent (0 bonus, no duplicate!)
const eveningReload = completeDayIntoEvening(
  evening1.nextDay,
  evening1.nextHistory,
  'sunny'
);
assert.equal(eveningReload.bonusCoins, 0);
assert.equal(eveningReload.nextHistory.length, 1);

// Advancing from evening moves cleanly to Day 2 morning with fresh theme & weather
const day2Transition = advanceToNextDay(evening1.nextDay);
assert.equal(day2Transition.nextDay.dayNumber, 2);
assert.equal(day2Transition.nextDay.phase, 'morning');
assert.equal(day2Transition.nextDay.themeId, 'rainy_cocoa');
assert.equal(day2Transition.suggestedWeather, 'rainy');
assert.equal(day2Transition.nextDay.guestsServedToday.length, 0);

// Reload persistence round-trip preserves exact mid-day & evening day state
const exportedDaySave = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 195,
  servedCount: 5,
  dayProgress: evening1.nextDay,
  dayHistory: evening1.nextHistory,
});
const restoredDaySave = importSaveJson(exportedDaySave);
assert.equal(restoredDaySave.ok, true);
if (restoredDaySave.ok) {
  assert.equal(restoredDaySave.state.version, CURRENT_SAVE_VERSION);
  assert.equal(restoredDaySave.state.dayProgress.phase, 'evening');
  assert.equal(restoredDaySave.state.dayProgress.eveningBonusClaimed, true);
  assert.equal(restoredDaySave.state.dayHistory.length, 1);
  assert.equal(restoredDaySave.state.dayHistory[0].guestsServed.length, 5);
}

// 12. Step 05: Story Chapter 1 «День народження Пуха» (3 themes × 3 days + caffeine safety + idempotent finale)
assert.equal(BIRTHDAY_THEME_ORDER.length, 3);
let storyProgress = createInitialBirthdayStoryState();
assert.equal(getActiveBirthdayDecor(storyProgress), null);

for (const theme of BIRTHDAY_THEME_ORDER) {
  storyProgress = startBirthdayChapter(storyProgress, theme);
  assert.equal(storyProgress.status, 'active');
  assert.equal(storyProgress.stageDay, 1);
  assert.deepEqual(getActiveBirthdayDecor(storyProgress), { theme, level: 1 });

  // Day 1 prep order
  assert.equal(getBirthdayOrderRoleForSlot(storyProgress, 0, DAY_GUEST_TARGET), 'prep_day1');
  const day1Order = generateOrder(30, 'sunny', undefined, {
    birthdayStory: { role: 'prep_day1', theme },
  });
  assert.equal(day1Order.birthdayStoryRole, 'prep_day1');
  assert.equal(day1Order.birthdayTheme, theme);
  assert.equal(
    validateOrder(
      day1Order,
      DRINK_RECIPES[day1Order.drinkId as keyof typeof DRINK_RECIPES].sampleDrink,
      PASTRY_RECIPES[day1Order.pastryId!].expected
    ).ok,
    true
  );

  storyProgress = markBirthdayStoryOrderServed(storyProgress);
  assert.equal(getBirthdayOrderRoleForSlot(storyProgress, 1, DAY_GUEST_TARGET), null);
  const eve1 = settleBirthdayChapterAtEvening(storyProgress);
  assert.equal(eve1.finaleBonusCoins, 0);
  assert.equal(eve1.justCompletedFinale, false);
  assert.equal(eve1.eveningHighlightOverride, BIRTHDAY_THEMES[theme].day1EveningNote);

  // Day 2 rehearsal order
  storyProgress = advanceBirthdayStageOnNextMorning(eve1.nextStory);
  assert.equal(storyProgress.stageDay, 2);
  assert.deepEqual(getActiveBirthdayDecor(storyProgress), { theme, level: 2 });
  assert.equal(getBirthdayOrderRoleForSlot(storyProgress, 0, DAY_GUEST_TARGET), 'prep_day2');
  const eve2 = settleBirthdayChapterAtEvening(
    markBirthdayStoryOrderServed(storyProgress)
  );
  assert.equal(eve2.finaleBonusCoins, 0);

  // Day 3 Grand Finale — Puff arrives on slot #5 (index 4), 100% caffeine-free!
  storyProgress = advanceBirthdayStageOnNextMorning(eve2.nextStory);
  assert.equal(storyProgress.stageDay, 3);
  assert.equal(getBirthdayOrderRoleForSlot(storyProgress, 0, DAY_GUEST_TARGET), null);
  assert.equal(getBirthdayOrderRoleForSlot(storyProgress, 4, DAY_GUEST_TARGET), 'finale_party');

  // Verify Forest finale safely avoids locked carrot_cake when not unlocked, and uses it when unlocked!
  const finaleNoUnlocks = generateOrder(35, 'sunny', undefined, {
    unlockedRecipes: [],
    birthdayStory: { role: 'finale_party', theme },
  });
  assert.equal(finaleNoUnlocks.guestId, 'puh');
  assert.notEqual(finaleNoUnlocks.pastryId, 'carrot_cake');
  const finaleDrinkRecipe =
    DRINK_RECIPES[finaleNoUnlocks.drinkId as keyof typeof DRINK_RECIPES];
  // Crucial invariant: Puff's birthday drink NEVER contains espresso or matcha!
  if (finaleDrinkRecipe.sampleDrink.category === 'hot') {
    assert.equal(finaleDrinkRecipe.sampleDrink.ingredients.espresso ?? 0, 0);
    assert.equal(finaleDrinkRecipe.sampleDrink.ingredients.matcha ?? 0, 0);
  }
  assert.equal(
    validateOrder(
      finaleNoUnlocks,
      finaleDrinkRecipe.sampleDrink,
      PASTRY_RECIPES[finaleNoUnlocks.pastryId!].expected
    ).ok,
    true
  );

  // Evening settlement on Day 3 awards +40 fish ONCE and unlocks theme postcard
  storyProgress = markBirthdayStoryOrderServed(storyProgress);
  const eve3 = settleBirthdayChapterAtEvening(storyProgress);
  assert.equal(eve3.finaleBonusCoins, BIRTHDAY_FINALE_BONUS_COINS);
  assert.equal(eve3.justCompletedFinale, true);
  assert.equal(eve3.nextStory.status, 'completed');
  assert.ok(eve3.nextStory.completedThemes.includes(theme));

  // Idempotent reload check: calling settle again awards 0 bonus!
  const eve3Reload = settleBirthdayChapterAtEvening(eve3.nextStory);
  assert.equal(eve3Reload.finaleBonusCoins, 0);
  assert.equal(eve3Reload.justCompletedFinale, false);

  storyProgress = eve3.nextStory;
}

// All 3 themes completed & persist cleanly through export/import v5 save
assert.deepEqual(storyProgress.completedThemes, ['strawberry', 'space', 'forest']);
const exportedStory = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 320,
  puhBirthday: storyProgress,
});
const importedStory = importSaveJson(exportedStory);
assert.equal(importedStory.ok, true);
if (importedStory.ok) {
  assert.equal(importedStory.state.version, CURRENT_SAVE_VERSION);
  assert.deepEqual(importedStory.state.puhBirthday.completedThemes, [
    'strawberry',
    'space',
    'forest',
  ]);
  assert.equal(importedStory.state.puhBirthday.status, 'completed');
}

// 13. Step 06: Local letters (`public/content/letters.json`), Wall Art safety cap, & Marzipan Care v6 persistence
const rawLettersJson = JSON.parse(
  readFileSync(new URL('../public/content/letters.json', import.meta.url), 'utf8')
);
const parsedLetters = sanitizeLettersCatalog(rawLettersJson);
assert.ok(parsedLetters.length >= 6);
assert.equal(parsedLetters.length, DEFAULT_CAFE_LETTERS.length);
assert.equal(getUnlockedLetters(parsedLetters, 1, 0).length, 1);
assert.equal(getUnlockedLetters(parsedLetters, 6, 20).length, parsedLetters.length);
assert.equal(
  getUnreadLettersCount(
    getUnlockedLetters(parsedLetters, 3, 10),
    ['letter_welcome_marzipan']
  ),
  2
);
// Malformed letter payload safely falls back to defaults without throwing
assert.deepEqual(sanitizeLettersCatalog({ bad: true }), DEFAULT_CAFE_LETTERS);

// Wall art sanitizer blocks unsafe URLs / oversized payloads, preserves valid WebP drawings
assert.equal(
  sanitizeWallArt({ dataUrl: 'javascript:alert(1)', title: 'bad' }).dataUrl,
  null
);
assert.equal(
  sanitizeWallArt({
    dataUrl: `data:image/webp;base64,${'A'.repeat(MAX_WALL_ART_DATA_URL_LENGTH + 10)}`,
  }).dataUrl,
  null
);
const validArt = sanitizeWallArt({
  dataUrl: 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=',
  title: '  Мій котик  ',
  frameStyle: 'blush_ribbon',
  visible: true,
});
assert.ok(validArt.dataUrl?.startsWith('data:image/webp;base64,'));
assert.equal(validArt.title, 'Мій котик');
assert.equal(validArt.frameStyle, 'blush_ribbon');

// Full v6 save export/import preserves letters, wall art, and Marzipan care cleanly
const v6Export = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 303,
  readLetterIds: ['letter_welcome_marzipan', 'letter_puh_cocoa'],
  wallArt: validArt,
  marzipanCare: {
    treatsGiven: 4,
    yarnGamesPlayed: 2,
    petsCount: 9,
    lastPlayRewardDay: 6,
  },
});
const v6Import = importSaveJson(v6Export);
assert.equal(v6Import.ok, true);
if (v6Import.ok) {
  assert.equal(v6Import.state.version, CURRENT_SAVE_VERSION);
  assert.deepEqual(v6Import.state.readLetterIds, [
    'letter_welcome_marzipan',
    'letter_puh_cocoa',
  ]);
  assert.equal(v6Import.state.wallArt.title, 'Мій котик');
  assert.equal(v6Import.state.wallArt.frameStyle, 'blush_ribbon');
  assert.equal(v6Import.state.marzipanCare.treatsGiven, 4);
  assert.equal(v6Import.state.marzipanCare.lastPlayRewardDay, 6);
}

// 14. Child Guided Step-by-Step Hints (`computeGuidedHint`)
const firstOrder = generateOrder(1, 'sunny'); // Puff: cocoa_marshmallow
const hintClosed = computeGuidedHint({
  order: firstOrder,
  emotion: 'waiting',
  isWorkbenchOpen: false,
  activeTab: 'hot',
  trayDrink: null,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: null,
});
assert.equal(hintClosed.highlightTab, 'hot');
assert.equal(hintClosed.highlightServe, false);

const hintPartialHot = computeGuidedHint({
  order: firstOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'hot',
  trayDrink: null,
  trayPastry: null,
  hotIngredients: { cocoa: 1 },
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: null,
});
assert.deepEqual(hintPartialHot.highlightHotIngredients, ['warmMilk', 'marshmallow']);
assert.equal(hintPartialHot.highlightPutOnTray, false);

const hintReadyHot = computeGuidedHint({
  order: firstOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'hot',
  trayDrink: null,
  trayPastry: null,
  hotIngredients: { cocoa: 1, warmMilk: 1, marshmallow: 1 },
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: null,
});
assert.equal(hintReadyHot.highlightPutOnTray, true);
assert.deepEqual(hintReadyHot.highlightHotIngredients, []);

const hintServeNow = computeGuidedHint({
  order: firstOrder,
  emotion: 'waiting',
  isWorkbenchOpen: false,
  activeTab: 'hot',
  trayDrink: { category: 'hot', ingredients: { cocoa: 1, warmMilk: 1, marshmallow: 1 } },
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: null,
});
assert.equal(hintServeNow.highlightServe, true);

// 15. Wave C Atmosphere & Lighting Scenarios + Marzipan Purr Rotation
const morningLight = resolveCafeLightingMood({
  weather: 'sunny',
  servedToday: 0,
  guestsTarget: 5,
});
assert.equal(morningLight.mood, 'morning_fresh');
assert.ok(morningLight.sunbeamOpacity > 0);

const afternoonLight = resolveCafeLightingMood({
  weather: 'sunny',
  servedToday: 2,
  guestsTarget: 5,
});
assert.equal(afternoonLight.mood, 'afternoon_golden');
assert.ok(afternoonLight.pendantGlow > morningLight.pendantGlow);

const eveningLight = resolveCafeLightingMood({
  weather: 'sunny',
  servedToday: 4,
  guestsTarget: 5,
  isLateAfternoon: true,
});
assert.equal(eveningLight.mood, 'evening_amber');
assert.ok(eveningLight.pendantGlow > afternoonLight.pendantGlow);
assert.ok(eveningLight.windowSunsetOpacity > 0.15);
assert.ok(eveningLight.fairyTwinkleOpacity > 0.7);

const rainyLight = resolveCafeLightingMood({
  weather: 'rainy',
  servedToday: 1,
  guestsTarget: 5,
});
assert.equal(rainyLight.mood, 'rainy_sanctuary');
assert.equal(rainyLight.sunbeamOpacity, 0);
assert.ok(rainyLight.pendantGlow > morningLight.pendantGlow);

const snowyLight = resolveCafeLightingMood({
  weather: 'snowy',
  servedToday: 1,
  guestsTarget: 5,
});
assert.equal(snowyLight.mood, 'snowy_hearth');
assert.equal(snowyLight.sunbeamOpacity, 0);
assert.ok(snowyLight.fairyTwinkleOpacity >= 0.8);

assert.equal(getMarzipanPurrPhrase(0), MARZIPAN_PURR_PHRASES[0]);
assert.equal(
  getMarzipanPurrPhrase(MARZIPAN_PURR_PHRASES.length),
  MARZIPAN_PURR_PHRASES[0]
);
assert.notEqual(getMarzipanPurrPhrase(1), getMarzipanPurrPhrase(2));

// 16. Chapter 2 Detective Mystery («Таємниця загубленого рецепта» + Golden Cocoa + v7 persistence)
assert.equal(MYSTERY_CLUES.length, 3);
let mystery = createInitialRecipeMysteryState();
assert.equal(isGoldenCocoaUnlocked(mystery), false);
assert.equal(getMysteryOrderRoleForSlot(mystery, 0), null);

// Start Chapter 2 -> Day 1 Marsel
mystery = startRecipeMysteryChapter(mystery);
assert.equal(mystery.status, 'active');
assert.equal(mystery.stageDay, 1);
assert.equal(getMysteryOrderRoleForSlot(mystery, 0), 'mystery_day1_marsel');

// Day 1 dialogue choice remembered & adjusts drink + greeting
mystery = recordMysteryDay1Choice(mystery, 'spiced_cozy');
assert.equal(mystery.day1Choice, 'spiced_cozy');
const mDay1Order = generateOrder(40, 'rainy', undefined, {
  mysteryStory: { role: 'mystery_day1_marsel', day1Choice: mystery.day1Choice },
});
assert.equal(mDay1Order.guestId, 'marsel');
assert.equal(mDay1Order.drinkId, 'cappuccino_cinnamon');
const mDay1Res = markMysteryStepServed(mystery, 'mystery_day1_marsel');
mystery = mDay1Res.nextStory;
assert.equal(mDay1Res.finaleBonusCoins, 0);
assert.deepEqual(mystery.discoveredClues, [1]);
assert.equal(getMysteryOrderRoleForSlot(mystery, 1), null);
const mEve1 = settleRecipeMysteryAtEvening(mystery);
assert.ok(mEve1.eveningHighlightOverride?.includes('День 1/3'));

// Day 2 -> Sofiya remembers Day 1 choice + Player picks nickname + Persyk brings Clue 3
mystery = advanceMysteryStageOnNextMorning(mEve1.nextStory);
assert.equal(mystery.stageDay, 2);
assert.equal(getMysteryOrderRoleForSlot(mystery, 0), 'mystery_day2_sofiya');
const mDay2SofiyaOrder = generateOrder(45, 'sunny', undefined, {
  mysteryStory: { role: 'mystery_day2_sofiya' },
});
const sofiyaAskText = buildOrderGreeting(mDay2SofiyaOrder, 'Американо', 'sunny', {
  day1Choice: mystery.day1Choice,
  day2Choice: null,
});
assert.ok(sofiyaAskText.includes('кориці'));
mystery = recordMysteryDay2Choice(mystery, 'golden_mur_name');
const sofiyaReplyText = buildOrderGreeting(mDay2SofiyaOrder, 'Американо', 'sunny', {
  day1Choice: mystery.day1Choice,
  day2Choice: mystery.day2Choice,
});
assert.ok(sofiyaReplyText.includes('Золотий Мур'));
mystery = markMysteryStepServed(mystery, 'mystery_day2_sofiya').nextStory;
assert.deepEqual(mystery.discoveredClues, [1, 2]);
assert.equal(getMysteryOrderRoleForSlot(mystery, 1), null);
assert.equal(getMysteryOrderRoleForSlot(mystery, 2), 'mystery_day2_persyk');
mystery = markMysteryStepServed(mystery, 'mystery_day2_persyk').nextStory;
assert.deepEqual(mystery.discoveredClues, [1, 2, 3]);
const mEve2 = settleRecipeMysteryAtEvening(mystery);
assert.ok(mEve2.eveningHighlightOverride?.includes('День 2/3'));

// Day 3 Finale -> Brew Legendary «Золоте какао «Мур-Лате»» (caffeine-free!) + idempotent +45 fish
mystery = advanceMysteryStageOnNextMorning(mEve2.nextStory);
assert.equal(mystery.stageDay, 3);
assert.equal(getMysteryOrderRoleForSlot(mystery, 0), 'mystery_day3_finale');
const mFinaleOrder = generateOrder(50, 'snowy', undefined, {
  mysteryStory: { role: 'mystery_day3_finale' },
});
assert.equal(mFinaleOrder.guestId, 'marsel');
assert.equal(mFinaleOrder.drinkId, 'golden_cocoa');
const goldenSample = DRINK_RECIPES.golden_cocoa.sampleDrink;
assert.equal(validateOrder(mFinaleOrder, goldenSample, null).ok, true);
// Puff caffeine safety: Puff happily accepts Golden Cocoa too!
assert.equal(
  validateOrder({ ...mFinaleOrder, guestId: 'puh' }, goldenSample, null).ok,
  true
);

const mSolved = markMysteryStepServed(mystery, 'mystery_day3_finale');
assert.equal(mSolved.justSolvedMystery, true);
assert.equal(mSolved.finaleBonusCoins, MYSTERY_FINALE_BONUS_COINS);
assert.equal(mSolved.nextStory.status, 'completed');
assert.equal(isGoldenCocoaUnlocked(mSolved.nextStory), true);
// Idempotent reload guard: calling again awards 0 bonus!
const mSolvedAgain = markMysteryStepServed(mSolved.nextStory, 'mystery_day3_finale');
assert.equal(mSolvedAgain.finaleBonusCoins, 0);
assert.equal(mSolvedAgain.justSolvedMystery, false);

// v7 save export/import & v6 backward migration preserve mystery choices & unlocked state cleanly
const v7Export = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 450,
  recipeMystery: mSolved.nextStory,
});
const v7Import = importSaveJson(v7Export);
assert.equal(v7Import.ok, true);
if (v7Import.ok) {
  assert.equal(v7Import.state.version, CURRENT_SAVE_VERSION);
  assert.equal(v7Import.state.recipeMystery.status, 'completed');
  assert.equal(v7Import.state.recipeMystery.day1Choice, 'spiced_cozy');
  assert.equal(v7Import.state.recipeMystery.day2Choice, 'golden_mur_name');
  assert.deepEqual(v7Import.state.recipeMystery.discoveredClues, [1, 2, 3]);
}

const legacyV6 = parseAndSanitizeSave({ version: 6, coins: 150, servedCount: 8 });
assert.equal(legacyV6.ok, true);
if (legacyV6.ok) {
  assert.equal(legacyV6.migrated, true);
  assert.equal(legacyV6.state.recipeMystery.status, 'not_started');
  assert.equal(legacyV6.state.livingFriendship.pendingGift, null);
  assert.deepEqual(legacyV6.state.livingFriendship.completedMoments, []);
}

// 17. Living Friendship: Cross-guest secret gifts, wish quoting, mood riddles, ambient observations & v8 persistence
assert.equal(FRIENDSHIP_MOMENT_ORDER.length, 4);
assert.equal(MOOD_RIDDLES.length, 6);
let living = createInitialLivingFriendshipState();

// Order #7 triggers a cross-guest send_gift take-away combo
const sendOrder7 = generateOrder(7, 'rainy', 'marsel', {
  livingFriendship: living,
});
assert.equal(sendOrder7.friendGiftRole, 'send');
assert.ok(sendOrder7.friendGiftMomentId);
assert.equal(sendOrder7.serviceMode, 'takeaway');
assert.equal(sendOrder7.isCombo, true);
assert.ok(
  validateOrder(
    sendOrder7,
    {
      ...DRINK_RECIPES[sendOrder7.drinkId as keyof typeof DRINK_RECIPES]
        .sampleDrink,
      takeaway: { stickers: [], wishText: 'Обіймаю!' },
    },
    PASTRY_RECIPES[sendOrder7.pastryId!].expected
  ).ok
);

// Sending the gift schedules the partner recipient for the VERY NEXT visit & preserves wishText!
living = recordSentFriendGift(living, sendOrder7.friendGiftMomentId!, 'Обіймаю!');
assert.equal(living.pendingGift?.momentId, sendOrder7.friendGiftMomentId);
assert.equal(living.pendingGift?.wishText, 'Обіймаю!');

const receiveOrder = generateOrder(9, 'rainy', sendOrder7.guestId, {
  livingFriendship: living,
});
assert.equal(receiveOrder.friendGiftRole, 'receive');
assert.equal(
  receiveOrder.guestId,
  FRIENDSHIP_MOMENTS[sendOrder7.friendGiftMomentId!].toGuestId
);
const receiveGreeting = buildOrderGreeting(receiveOrder, '', 'rainy');
assert.ok(receiveGreeting.includes('Обіймаю!'));

// Completing recipient visit unlocks the keepsake moment in Friendship Album & clears pendingGift
const doneMoment = completeReceivedFriendGift(
  living,
  receiveOrder.friendGiftMomentId!
);
assert.equal(doneMoment.isFirstTimeMoment, true);
assert.equal(doneMoment.nextState.pendingGift, null);
assert.ok(
  doneMoment.nextState.completedMoments.includes(
    receiveOrder.friendGiftMomentId!
  )
);
living = doneMoment.nextState;

// Order #9 (when no pendingGift) triggers a cozy flavor mood riddle (and Puff's riddle stays 100% caffeine-free!)
const riddleDirective = resolveNextLivingEvent(living, 9, 'marsel');
assert.equal(riddleDirective?.type, 'mood_riddle');
const riddleOrder = generateOrder(9, 'sunny', 'marsel', {
  livingFriendship: living,
});
assert.equal(riddleOrder.isMoodRiddle, true);
assert.ok(riddleOrder.moodRiddlePrompt);
assert.equal(
  validateOrder(
    riddleOrder,
    DRINK_RECIPES[riddleOrder.drinkId as keyof typeof DRINK_RECIPES].sampleDrink,
    null
  ).ok,
  true
);
const puhRiddle = MOOD_RIDDLES.find((r) => r.guestId === 'puh')!;
const puhRiddleSample = DRINK_RECIPES[puhRiddle.drinkId].sampleDrink;
if (puhRiddleSample.category === 'hot') {
  assert.equal(puhRiddleSample.ingredients.espresso ?? 0, 0);
  assert.equal(puhRiddleSample.ingredients.matcha ?? 0, 0);
}
living = recordSolvedMoodRiddle(living);
assert.equal(living.moodRiddlesSolved, 1);

// Ambient observations compliment child's wall art & Marzipan's outfit cleanly
const wallObs = buildAmbientObservation({
  orderId: 10,
  guestId: 'persyk',
  wallArt: {
    dataUrl: 'data:image/webp;base64,AAA',
    title: 'Котик на місяці',
    frameStyle: 'blush_ribbon',
    visible: true,
  },
  equippedAccessories: { head: 'chef_hat', eyes: null, neck: null },
  enabledDecor: ['daisy_vase'],
  musicBoxPlaying: false,
  muted: false,
  goldenBookVisible: true,
});
assert.ok(wallObs && wallObs.length > 10);

// v8 export/import round-trip preserves pendingGift, completedMoments & moodRiddlesSolved
const v8Export = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 520,
  livingFriendship: {
    ...living,
    pendingGift: {
      momentId: 'miya_to_puh',
      fromGuestId: 'miya',
      toGuestId: 'puh',
      wishText: 'Усміхнись!',
    },
  },
});
const v8Import = importSaveJson(v8Export);
assert.equal(v8Import.ok, true);
if (v8Import.ok) {
  assert.equal(v8Import.state.version, CURRENT_SAVE_VERSION);
  assert.equal(v8Import.state.livingFriendship.moodRiddlesSolved, 1);
  assert.equal(v8Import.state.livingFriendship.pendingGift?.momentId, 'miya_to_puh');
  assert.equal(
    v8Import.state.livingFriendship.pendingGift?.wishText,
    'Усміхнись!'
  );
  assert.ok(
    v8Import.state.livingFriendship.completedMoments.includes(
      sendOrder7.friendGiftMomentId!
    )
  );
}

// 18. Chapter 3 («Зоряна ніч Лисички Луни» + Starfall window + Starlight Cocktail + v9 persistence)
let starlight = createInitialStarlightStoryState();
assert.equal(isStarlightCocktailUnlocked(starlight), false);
assert.equal(isStarfallActiveInWindow(starlight), false);
assert.equal(getStarlightOrderRoleForSlot(starlight, 0), null);

// Start Chapter 3 -> Day 1 Shy Luna + Day 1 choice
starlight = startStarlightChapter(starlight);
assert.equal(starlight.status, 'active');
assert.equal(starlight.stageDay, 1);
assert.equal(getStarlightOrderRoleForSlot(starlight, 0), 'starlight_day1_luna');
starlight = recordStarlightDay1Choice(starlight, 'cup_wishes');
const sDay1Order = generateOrder(60, 'sunny', undefined, {
  starlightStory: { role: 'starlight_day1_luna' },
});
assert.equal(sDay1Order.guestId, 'luna');
assert.equal(sDay1Order.serviceMode, 'takeaway');
assert.equal(sDay1Order.drinkId, 'strawberry_milkshake');
starlight = markStarlightStepServed(starlight, 'starlight_day1_luna').nextStory;
assert.equal(getStarlightOrderRoleForSlot(starlight, 1), null);
const sEve1 = settleStarlightAtEvening(starlight);
assert.ok(sEve1.eveningHighlightOverride?.includes('День 1/3'));

// Day 2 -> Miya remembers Day 1 choice + names constellation + Marsel brings telescope
starlight = advanceStarlightStageOnNextMorning(sEve1.nextStory);
assert.equal(starlight.stageDay, 2);
assert.equal(getStarlightOrderRoleForSlot(starlight, 0), 'starlight_day2_miya');
const sDay2Miya = generateOrder(65, 'sunny', undefined, {
  starlightStory: { role: 'starlight_day2_miya' },
});
const miyaAsk = buildOrderGreeting(sDay2Miya, 'Дитячий Мохіто', 'sunny', {
  starlightDay1Choice: starlight.day1Choice,
  starlightDay2Choice: null,
});
assert.ok(miyaAsk.includes('стаканчиках'));
starlight = recordStarlightDay2Choice(starlight, 'fox_constellation');
starlight = markStarlightStepServed(starlight, 'starlight_day2_miya').nextStory;
assert.equal(getStarlightOrderRoleForSlot(starlight, 2), 'starlight_day2_marsel');
starlight = markStarlightStepServed(starlight, 'starlight_day2_marsel').nextStory;
const sEve2 = settleStarlightAtEvening(starlight);
assert.ok(sEve2.eveningHighlightOverride?.includes('День 2/3'));

// Day 3 Finale -> Starfall ignites automatically in window! Brew «Зоряний коктейль Луни»!
starlight = advanceStarlightStageOnNextMorning(sEve2.nextStory);
assert.equal(starlight.stageDay, 3);
assert.equal(isStarfallActiveInWindow(starlight), true);
assert.equal(getStarlightOrderRoleForSlot(starlight, 0), 'starlight_day3_finale');
const sFinaleOrder = generateOrder(70, 'sunny', undefined, {
  starlightStory: { role: 'starlight_day3_finale' },
});
assert.equal(sFinaleOrder.guestId, 'luna');
assert.equal(sFinaleOrder.drinkId, 'starlight_cocktail');
const starlightSample = DRINK_RECIPES.starlight_cocktail.sampleDrink;
assert.equal(validateOrder(sFinaleOrder, starlightSample, null).ok, true);
// Caffeine-free: Puff safely enjoys Starlight Cocktail too!
assert.equal(
  validateOrder({ ...sFinaleOrder, guestId: 'puh' }, starlightSample, null).ok,
  true
);

const sSolved = markStarlightStepServed(starlight, 'starlight_day3_finale');
assert.equal(sSolved.justCompletedStarlight, true);
assert.equal(sSolved.finaleBonusCoins, STARLIGHT_FINALE_BONUS_COINS);
assert.equal(sSolved.nextStory.status, 'completed');
assert.equal(isStarlightCocktailUnlocked(sSolved.nextStory), true);
assert.equal(isStarfallActiveInWindow(sSolved.nextStory), true);
// Idempotent reload check: calling again awards 0 bonus!
assert.equal(
  markStarlightStepServed(sSolved.nextStory, 'starlight_day3_finale')
    .finaleBonusCoins,
  0
);

// v9 save export/import & v8 backward migration preserve Chapter 3 cleanly
const v9Export = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 680,
  lunaStarlight: sSolved.nextStory,
});
const v9Import = importSaveJson(v9Export);
assert.equal(v9Import.ok, true);
if (v9Import.ok) {
  assert.equal(v9Import.state.version, CURRENT_SAVE_VERSION);
  assert.equal(v9Import.state.lunaStarlight.status, 'completed');
  assert.equal(v9Import.state.lunaStarlight.day1Choice, 'cup_wishes');
  assert.equal(v9Import.state.lunaStarlight.day2Choice, 'fox_constellation');
  assert.equal(v9Import.state.lunaStarlight.starfallEnabled, true);
}

const legacyV8 = parseAndSanitizeSave({ version: 8, coins: 220, servedCount: 14 });
assert.equal(legacyV8.ok, true);
if (legacyV8.ok) {
  assert.equal(legacyV8.migrated, true);
  assert.equal(legacyV8.state.lunaStarlight.status, 'not_started');
}

// 19. Chapter 4 («Дороги Котика-мандрівника» + 3 Routes + Traveler Mocha + Puff Caffeine Safety + v10 persistence)
let exp = createInitialExpeditionStoryState();
assert.equal(isTravelerMochaUnlocked(exp), false);
assert.equal(getExpeditionOrderRoleForSlot(exp, 0), null);

// Start Chapter 4 on route «mint_valley» -> Day 1 Take-away travel pack
exp = startExpeditionChapter(exp, 'mint_valley');
assert.equal(exp.status, 'active');
assert.equal(exp.route, 'mint_valley');
assert.equal(exp.stageDay, 1);
assert.equal(getExpeditionOrderRoleForSlot(exp, 0), 'expedition_day1_pack');

const expDay1Order = generateOrder(80, 'sunny', undefined, {
  expeditionStory: { role: 'expedition_day1_pack', route: 'mint_valley' },
});
assert.equal(expDay1Order.guestId, 'mandrivnyk');
// Must NOT set isTravelerGuest so exact route pack is validated!
assert.equal(Boolean(expDay1Order.isTravelerGuest), false);
assert.equal(expDay1Order.serviceMode, 'takeaway');
assert.equal(expDay1Order.isCombo, true);
assert.equal(expDay1Order.drinkId, TRAVELER_ROUTES.mint_valley.packDrinkId);
assert.equal(expDay1Order.pastryId, TRAVELER_ROUTES.mint_valley.packPastryId);

const mintDrinkSample =
  DRINK_RECIPES[TRAVELER_ROUTES.mint_valley.packDrinkId].sampleDrink;
const mintPastrySample =
  PASTRY_RECIPES[TRAVELER_ROUTES.mint_valley.packPastryId].expected;
assert.equal(
  validateOrder(
    expDay1Order,
    {
      ...mintDrinkSample,
      takeaway: { stickers: [], wishText: 'Гарної дороги!' },
    },
    mintPastrySample
  ).ok,
  true
);

// Serving Day 1 saves the player's take-away wish text!
exp = markExpeditionStepServed(
  exp,
  'expedition_day1_pack',
  'Гарної дороги!'
).nextStory;
assert.equal(exp.travelWishText, 'Гарної дороги!');
assert.equal(getExpeditionOrderRoleForSlot(exp, 1), null);
const expEve1 = settleExpeditionAtEvening(exp);
assert.ok(expEve1.eveningHighlightOverride?.includes('День 1/3'));

// Day 2 -> Persyk brings a postcard quoting the player's travel wish + offers 3 welcome choices
exp = advanceExpeditionStageOnNextMorning(expEve1.nextStory);
assert.equal(exp.stageDay, 2);
assert.equal(getExpeditionOrderRoleForSlot(exp, 0), 'expedition_day2_postcard');
const expDay2Order = generateOrder(85, 'sunny', undefined, {
  expeditionStory: { role: 'expedition_day2_postcard', route: 'mint_valley' },
});
assert.equal(expDay2Order.guestId, 'persyk');
assert.equal(expDay2Order.isCombo, true);
const persykGreeting = buildOrderGreeting(expDay2Order, 'Капучино', 'sunny', {
  expeditionDay2Choice: null,
  expeditionTravelWish: exp.travelWishText,
});
assert.ok(persykGreeting.includes('Гарної дороги!'));

exp = recordExpeditionDay2Choice(exp, 'story_evening');
exp = markExpeditionStepServed(exp, 'expedition_day2_postcard').nextStory;
const expEve2 = settleExpeditionAtEvening(exp);
assert.ok(expEve2.eveningHighlightOverride?.includes('День 2/3'));

// Day 3 -> Traveler returns remembering both wish & Day 2 choice, asks for «Мокко мандрівника»!
exp = advanceExpeditionStageOnNextMorning(expEve2.nextStory);
assert.equal(exp.stageDay, 3);
assert.equal(getExpeditionOrderRoleForSlot(exp, 0), 'expedition_day3_return');
const expDay3Order = generateOrder(90, 'sunny', undefined, {
  expeditionStory: { role: 'expedition_day3_return', route: 'mint_valley' },
});
assert.equal(expDay3Order.guestId, 'mandrivnyk');
assert.equal(Boolean(expDay3Order.isTravelerGuest), false);
assert.equal(expDay3Order.drinkId, 'traveler_mocha');
const returnGreeting = buildOrderGreeting(
  expDay3Order,
  'Мокко мандрівника',
  'sunny',
  {
    expeditionDay2Choice: exp.day2Choice,
    expeditionTravelWish: exp.travelWishText,
  }
);
assert.ok(returnGreeting.includes('Гарної дороги!'));

// Validate «Мокко мандрівника» (espresso + cocoa + warmMilk + foam)
const mochaSample = DRINK_RECIPES.traveler_mocha.sampleDrink;
assert.equal(validateOrder(expDay3Order, mochaSample, null).ok, true);

// CRITICAL INVARIANT: «Мокко мандрівника» contains espresso, so Puff MUST reject it & never order it!
const puhMochaCheck = validateOrder(
  { ...expDay3Order, guestId: 'puh', drinkId: 'cocoa_marshmallow' },
  mochaSample,
  null
);
assert.equal(puhMochaCheck.ok, false);
assert.equal(puhMochaCheck.isPuhCoffeeReject, true);
for (let i = 100; i < 220; i++) {
  const randomOrder = generateOrder(i, 'rainy', undefined, {
    travelerMochaUnlocked: true,
  });
  if (randomOrder.guestId === 'puh') {
    assert.notEqual(randomOrder.drinkId, 'traveler_mocha');
  }
}

// Completing Day 3 awards +55 🐟 idempotently, unlocks Traveler Mocha, and records completed route
const expSolved = markExpeditionStepServed(exp, 'expedition_day3_return');
assert.equal(expSolved.justCompletedExpedition, true);
assert.equal(expSolved.finaleBonusCoins, EXPEDITION_FINALE_BONUS_COINS);
assert.equal(expSolved.nextStory.status, 'completed');
assert.ok(expSolved.nextStory.completedRoutes.includes('mint_valley'));
assert.equal(isTravelerMochaUnlocked(expSolved.nextStory), true);
// Idempotent reload guard: calling again awards 0 bonus!
assert.equal(
  markExpeditionStepServed(expSolved.nextStory, 'expedition_day3_return')
    .finaleBonusCoins,
  0
);

// Replay on a second route preserves earlier completedRoutes!
const replayExp = startExpeditionChapter(expSolved.nextStory, 'pine_bay');
assert.equal(replayExp.status, 'active');
assert.equal(replayExp.route, 'pine_bay');
assert.ok(replayExp.completedRoutes.includes('mint_valley'));
assert.equal(isTravelerMochaUnlocked(replayExp), true);

// v10 save export/import & v9 backward migration preserve Chapter 4 cleanly
const v10Export = exportSaveJson({
  ...DEFAULT_SAVE_STATE,
  coins: 790,
  travelerExpedition: expSolved.nextStory,
});
const v10Import = importSaveJson(v10Export);
assert.equal(v10Import.ok, true);
if (v10Import.ok) {
  assert.equal(v10Import.state.version, CURRENT_SAVE_VERSION);
  assert.equal(v10Import.state.travelerExpedition.status, 'completed');
  assert.equal(v10Import.state.travelerExpedition.route, 'mint_valley');
  assert.equal(
    v10Import.state.travelerExpedition.travelWishText,
    'Гарної дороги!'
  );
  assert.equal(v10Import.state.travelerExpedition.day2Choice, 'story_evening');
  assert.ok(
    v10Import.state.travelerExpedition.completedRoutes.includes('mint_valley')
  );
}

const legacyV9 = parseAndSanitizeSave({
  version: 9,
  coins: 340,
  servedCount: 22,
});
assert.equal(legacyV9.ok, true);
if (legacyV9.ok) {
  assert.equal(legacyV9.migrated, true);
  assert.equal(legacyV9.state.travelerExpedition.status, 'not_started');
  assert.deepEqual(legacyV9.state.travelerExpedition.completedRoutes, []);
}

// 20. Cozy Mini-Pizzas (5 recipes, order-independent toppings, oven baking, guided hints & recipe book)
const pizzaIds = [
  'pizza_margherita',
  'pizza_mushroom',
  'pizza_hawaiian',
  'pizza_cheese_corn',
  'pizza_mur_late',
] as const;
assert.equal(PIZZA_TOPPINGS.length, 6);
assert.equal(
  RECIPE_BOOK_PASTRY_CARDS.filter((c) => c.isPizza).length,
  pizzaIds.length
);

for (const pid of pizzaIds) {
  assert.equal(isPizzaRecipeId(pid), true);
  const recipe = PASTRY_RECIPES[pid];
  assert.equal(recipe.expected.type, 'pizza');
  if (recipe.expected.type !== 'pizza') continue;

  const pizzaOrder = {
    id: 300,
    guestId: 'persyk' as const,
    drinkId: 'cappuccino' as const,
    pastryId: pid,
    isCombo: true,
    weatherAtArrival: 'sunny' as const,
    serviceMode: 'dine-in' as const,
  };
  const capSample = DRINK_RECIPES.cappuccino.sampleDrink;

  // Order-independent reversed toppings + baked passes cleanly!
  const reversedToppings = [...recipe.expected.toppings].reverse();
  assert.equal(
    validateOrder(pizzaOrder, capSample, {
      type: 'pizza',
      toppings: reversedToppings,
      baked: true,
    }).ok,
    true
  );
  assert.equal(
    describePreparedPastry({
      type: 'pizza',
      toppings: reversedToppings,
      baked: true,
    }),
    recipe.name
  );

  // Unbaked pizza is rejected with warm oven feedback
  const rawRes = validateOrder(pizzaOrder, capSample, {
    type: 'pizza',
    toppings: recipe.expected.toppings,
    baked: false,
  });
  assert.equal(rawRes.ok, false);
  assert.ok(rawRes.feedback.includes('міні-пічці'));

  // Missing topping is rejected with clear topping feedback
  const missingRes = validateOrder(pizzaOrder, capSample, {
    type: 'pizza',
    toppings: recipe.expected.toppings.slice(1),
    baked: true,
  });
  assert.equal(missingRes.ok, false);
  assert.ok(missingRes.feedback.includes('бракує'));
}

// Extra topping check on Margherita (pineapple should not be on Margherita!)
const margheritaExtra = validateOrder(
  {
    id: 305,
    guestId: 'sofiya',
    drinkId: 'americano',
    pastryId: 'pizza_margherita',
    isCombo: true,
    weatherAtArrival: 'rainy',
    serviceMode: 'dine-in',
  },
  DRINK_RECIPES.americano.sampleDrink,
  {
    type: 'pizza',
    toppings: ['cheese', 'tomato', 'basil', 'pineapple'],
    baked: true,
  }
);
assert.equal(margheritaExtra.ok, false);
assert.ok(margheritaExtra.feedback.includes('Ананас'));

// Guided hints step through base -> toppings -> bake -> put on tray for Pizza!
const pizzaHintOrder = {
  id: 310,
  guestId: 'luna' as const,
  drinkId: 'sunrise' as const,
  pastryId: 'pizza_hawaiian' as const,
  isCombo: true,
  weatherAtArrival: 'sunny' as const,
  serviceMode: 'dine-in' as const,
};
const hStep1 = computeGuidedHint({
  order: pizzaHintOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'pastry',
  trayDrink: DRINK_RECIPES.sunrise.sampleDrink,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: null,
});
assert.equal(hStep1.highlightPastryBase, 'pizza');

const hStep2 = computeGuidedHint({
  order: pizzaHintOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'pastry',
  trayDrink: DRINK_RECIPES.sunrise.sampleDrink,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: { type: 'pizza', toppings: ['cheese'], baked: false },
});
assert.deepEqual(hStep2.highlightPizzaToppings, ['pineapple', 'corn']);

const hStep3 = computeGuidedHint({
  order: pizzaHintOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'pastry',
  trayDrink: DRINK_RECIPES.sunrise.sampleDrink,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: {
    type: 'pizza',
    toppings: ['cheese', 'pineapple', 'corn'],
    baked: false,
  },
});
assert.equal(hStep3.highlightBakePizza, true);

const hStep4 = computeGuidedHint({
  order: pizzaHintOrder,
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'pastry',
  trayDrink: DRINK_RECIPES.sunrise.sampleDrink,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: {
    type: 'pizza',
    toppings: ['cheese', 'pineapple', 'corn'],
    baked: true,
  },
});
assert.equal(hStep4.highlightPutOnTray, true);

// Guests naturally order pizzas in random combos!
let sawPizzaCombo = false;
for (let i = 40; i < 200; i++) {
  const o = generateOrder(i, 'sunny');
  if (o.pastryId && isPizzaRecipeId(o.pastryId)) {
    sawPizzaCombo = true;
    const greet = buildOrderGreeting(o, 'Напій', 'sunny');
    assert.ok(greet.includes(PASTRY_RECIPES[o.pastryId].name));
    break;
  }
}
assert.equal(sawPizzaCombo, true);

// 21. Honorary Guests (Mariyka, Anyutka, Sisters), 3 New Animal Friends, Expanded Menu & True Random Variety
assert.equal(REGULAR_GUEST_IDS.length, 9);
assert.ok(REGULAR_GUEST_IDS.includes('raccoon'));
assert.ok(REGULAR_GUEST_IDS.includes('red_panda'));
assert.ok(REGULAR_GUEST_IDS.includes('cockatoo'));
assert.deepEqual(HONORARY_GUEST_IDS, ['mariyka', 'anyutka', 'sisters']);

// Forced Honorary Visits work & never assign caffeine to Mariyka/Anyutka/Sisters!
for (const hid of HONORARY_GUEST_IDS) {
  const hOrder = generateOrder(35, 'sunny', undefined, {
    forceHonoraryGuest: hid,
  });
  assert.equal(hOrder.guestId, hid);
  assert.equal(hOrder.isHonoraryGuest, true);
  assert.equal(GUESTS[hid].isHonorary, true);
  if (hOrder.drinkId !== 'secret_daily' && hOrder.drinkId !== 'traveler_any') {
    const sample = DRINK_RECIPES[hOrder.drinkId].sampleDrink;
    if (sample.category === 'hot') {
      assert.equal(sample.ingredients.espresso ?? 0, 0);
      assert.equal(sample.ingredients.matcha ?? 0, 0);
    }
  }
}

// Mariyka gently rejects espresso/matcha just like Puff!
const mariykaCoffeeReject = validateOrder(
  {
    id: 360,
    guestId: 'mariyka',
    drinkId: 'hot_chocolate',
    isCombo: false,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
  },
  DRINK_RECIPES.espresso.sampleDrink,
  null
);
assert.equal(mariykaCoffeeReject.ok, false);
assert.equal(mariykaCoffeeReject.isPuhCoffeeReject, true);

// All 9 new drinks & 5 new pastries (Belgian Waffles + Caramel Donuts) validate cleanly!
const newDrinkIds = [
  'espresso_macchiato',
  'cinnamon_latte',
  'vanilla_milk_cloud',
  'hot_chocolate',
  'cinnamon_cocoa',
  'vanilla_milkshake',
  'orange_lemonade',
  'berry_fizz',
  'mint_orange_cooler',
] as const;
for (const did of newDrinkIds) {
  const r = DRINK_RECIPES[did];
  assert.equal(
    validateOrder(
      {
        id: 370,
        guestId: 'raccoon',
        drinkId: did,
        isCombo: false,
        weatherAtArrival: 'sunny',
        serviceMode: 'dine-in',
      },
      r.sampleDrink,
      null
    ).ok,
    true
  );
}

const newPastryIds = [
  'donut_caramel',
  'donut_caramel_sprinkles',
  'waffle_honey',
  'waffle_berry',
  'waffle_choco',
] as const;
for (const pid of newPastryIds) {
  const pr = PASTRY_RECIPES[pid];
  assert.equal(
    validateOrder(
      {
        id: 380,
        guestId: 'red_panda',
        drinkId: 'hot_chocolate',
        pastryId: pid,
        isCombo: true,
        weatherAtArrival: 'rainy',
        serviceMode: 'dine-in',
      },
      DRINK_RECIPES.hot_chocolate.sampleDrink,
      pr.expected
    ).ok,
    true
  );
}

// Waffle wrong topping gives clear feedback & guided hint points directly to expected topping!
const wrongWaffle = validateOrder(
  {
    id: 385,
    guestId: 'cockatoo',
    drinkId: 'mint_orange_cooler',
    pastryId: 'waffle_berry',
    isCombo: true,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
  },
  DRINK_RECIPES.mint_orange_cooler.sampleDrink,
  { type: 'waffle', topping: 'honey' }
);
assert.equal(wrongWaffle.ok, false);
assert.ok(wrongWaffle.feedback.includes('полуничним'));

const waffleHint = computeGuidedHint({
  order: {
    id: 386,
    guestId: 'cockatoo',
    drinkId: 'mint_orange_cooler',
    pastryId: 'waffle_berry',
    isCombo: true,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
  },
  emotion: 'waiting',
  isWorkbenchOpen: true,
  activeTab: 'pastry',
  trayDrink: DRINK_RECIPES.mint_orange_cooler.sampleDrink,
  trayPastry: null,
  hotIngredients: {},
  coldGlassMode: 'empty',
  cocktailIngredients: {},
  blenderIngredients: {},
  whippedCream: false,
  selectedPastry: { type: 'waffle', topping: 'honey' },
});
assert.equal(waffleHint.highlightWaffleTopping, 'berry');

// True random variety across 120 orders: sees new guests, honorary visits, >= 10 distinct drinks & >= 8 distinct pastries, and never repeats previous drink back-to-back!
const seenGuests = new Set<string>();
const seenDrinks = new Set<string>();
const seenPastries = new Set<string>();
let prevG: (typeof REGULAR_GUEST_IDS)[number] | undefined;
let prevD: keyof typeof DRINK_RECIPES | undefined;
let prevP: keyof typeof PASTRY_RECIPES | undefined;
for (let i = 15; i < 135; i++) {
  const o = generateOrder(i, i % 3 === 0 ? 'sunny' : 'rainy', prevG, {
    previousDrinkId: prevD,
    previousPastryId: prevP,
  });
  if (!o.isTravelerGuest && o.drinkId !== 'traveler_any' && o.drinkId !== 'secret_daily') {
    if (prevD) assert.notEqual(o.drinkId, prevD);
    seenDrinks.add(o.drinkId);
    prevD = o.drinkId;
  }
  if (o.pastryId) {
    if (prevP) assert.notEqual(o.pastryId, prevP);
    seenPastries.add(o.pastryId);
    prevP = o.pastryId;
  }
  seenGuests.add(o.guestId);
  if (REGULAR_GUEST_IDS.includes(o.guestId as (typeof REGULAR_GUEST_IDS)[number])) {
    prevG = o.guestId as (typeof REGULAR_GUEST_IDS)[number];
  }
}
assert.ok(seenGuests.has('raccoon') || seenGuests.has('red_panda') || seenGuests.has('cockatoo'));
assert.ok(seenGuests.has('mariyka') && seenGuests.has('anyutka') && seenGuests.has('sisters'));
assert.ok(seenDrinks.size >= 12, `Expected >=12 distinct drinks, got ${seenDrinks.size}`);
assert.ok(seenPastries.size >= 10, `Expected >=10 distinct pastries, got ${seenPastries.size}`);

// Storage safely preserves friendship for all new guests (raccoon, red_panda, cockatoo, mariyka, anyutka, sisters)!
const newFriendsSave = importSaveJson(
  exportSaveJson({
    ...DEFAULT_SAVE_STATE,
    friendship: {
      raccoon: 3,
      red_panda: 2,
      cockatoo: 4,
      mariyka: 5,
      anyutka: 3,
      sisters: 2,
    },
  })
);
assert.equal(newFriendsSave.ok, true);
if (newFriendsSave.ok) {
  assert.equal(newFriendsSave.state.friendship.raccoon, 3);
  assert.equal(newFriendsSave.state.friendship.red_panda, 2);
  assert.equal(newFriendsSave.state.friendship.cockatoo, 4);
  assert.equal(newFriendsSave.state.friendship.mariyka, 5);
  assert.equal(newFriendsSave.state.friendship.anyutka, 3);
  assert.equal(newFriendsSave.state.friendship.sisters, 2);
}

// 22. Hybrid Ukrainian Voice Manifest, Generated MP3 Integrity, Order/Hint Clip Composers & Kids Mode Persistence
assert.ok(VOICE_CLIP_MANIFEST.length >= 128, `Expected >=128 voice clips (120 game + 8 letters), got ${VOICE_CLIP_MANIFEST.length}`);
const seenVoiceClipIds = new Set<string>();
for (const clip of VOICE_CLIP_MANIFEST) {
  assert.ok(!seenVoiceClipIds.has(clip.id), `Duplicate voice clip id: ${clip.id}`);
  seenVoiceClipIds.add(clip.id);
  const mp3Path = `public/audio/voice/${clip.id}.mp3`;
  assert.equal(existsSync(mp3Path), true, `Missing generated voice clip: ${mp3Path}`);
  assert.ok(
    statSync(mp3Path).size > 500,
    `Voice clip looks empty or truncated: ${mp3Path}`
  );
}

// Every single drink (23) and pastry/pizza (18) builds a valid sequence of existing clips!
for (const drinkId of Object.keys(DRINK_RECIPES) as (keyof typeof DRINK_RECIPES)[]) {
  const clips = buildOrderVoiceClips({
    id: 400,
    guestId: 'anyutka',
    drinkId,
    isCombo: false,
    weatherAtArrival: 'sunny',
    serviceMode: 'takeaway',
    wantsLatteArt: true,
  });
  assert.ok(clips.includes('ord_want_anyutka'));
  assert.ok(clips.includes(`drink_${drinkId}`));
  assert.ok(clips.includes('ord_takeaway'));
  assert.ok(clips.includes('ord_latte_art'));
  for (const cid of clips) {
    assert.ok(VOICE_CLIP_TEXT[cid], `Unknown clip ID produced: ${cid}`);
  }
}

for (const pastryId of Object.keys(PASTRY_RECIPES) as (keyof typeof PASTRY_RECIPES)[]) {
  const clips = buildOrderVoiceClips({
    id: 401,
    guestId: 'mariyka',
    drinkId: 'vanilla_milk_cloud',
    pastryId,
    isCombo: true,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
  });
  assert.ok(clips.includes('ord_want_mariyka'));
  assert.ok(clips.includes('ord_and'));
  assert.ok(clips.includes(`pastry_${pastryId}`));
  for (const cid of clips) {
    assert.ok(VOICE_CLIP_TEXT[cid], `Unknown clip ID produced: ${cid}`);
  }
}

assert.deepEqual(
  buildOrderVoiceClips({
    id: 402,
    guestId: 'mandrivnyk',
    drinkId: 'traveler_any',
    isCombo: false,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
    isTravelerGuest: true,
  }),
  ['ord_traveler']
);

const sistersClips = buildOrderVoiceClips({
  id: 403,
  guestId: 'sisters',
  drinkId: 'secret_daily',
  isCombo: false,
  weatherAtArrival: 'sunny',
  serviceMode: 'dine-in',
  isHonoraryGuest: true,
});
assert.deepEqual(sistersClips, ['ord_want_sisters', 'ord_secret']);

// Guided hint voice clips resolve cleanly for hot ingredient, pizza topping, bake & serve steps!
const voiceHintOpenHot = buildGuidedHintVoiceClips(
  computeGuidedHint({
    order: {
      id: 410,
      guestId: 'mariyka',
      drinkId: 'vanilla_milk_cloud',
      isCombo: false,
      weatherAtArrival: 'sunny',
      serviceMode: 'dine-in',
    },
    emotion: 'waiting',
    isWorkbenchOpen: false,
    activeTab: 'hot',
    trayDrink: null,
    trayPastry: null,
    hotIngredients: {},
    coldGlassMode: 'empty',
    cocktailIngredients: {},
    blenderIngredients: {},
    whippedCream: false,
    selectedPastry: null,
  })
);
assert.deepEqual(voiceHintOpenHot, ['hint_open_hot']);

const voiceHintPizzaBake = buildGuidedHintVoiceClips(hStep3);
assert.deepEqual(voiceHintPizzaBake, ['hint_bake']);

const voiceHintTray = buildGuidedHintVoiceClips(hStep4);
assert.deepEqual(voiceHintTray, ['hint_put_tray']);

// Kids Mode (`kidsMode`) defaults safely to `false` on legacy saves and persists cleanly on export/import!
const legacyNoKids = parseAndSanitizeSave({ version: 10, coins: 42 });
assert.equal(legacyNoKids.ok, true);
if (legacyNoKids.ok) {
  assert.equal(legacyNoKids.state.kidsMode, false);
}

const kidsSaveRoundTrip = importSaveJson(
  exportSaveJson({
    ...DEFAULT_SAVE_STATE,
    kidsMode: true,
    coins: 77,
  })
);
assert.equal(kidsSaveRoundTrip.ok, true);
if (kidsSaveRoundTrip.ok) {
  assert.equal(kidsSaveRoundTrip.state.kidsMode, true);
  assert.equal(kidsSaveRoundTrip.state.coins, 77);
}

// 23. Concept 2.0 Wave 1: Shuffle-Bag Anti-Repeat Order Variety & ×5 Living Dialogue Pools
let mem = createEmptyVarietyMemory();
const wave1Drinks = new Set<string>();
const wave1Pastries = new Set<string>();
const wave1Guests = new Set<string>();
let prevWaveGuest: (typeof REGULAR_GUEST_IDS)[number] | undefined;
let prevWaveDrink: keyof typeof DRINK_RECIPES | undefined;
let prevWavePastry: keyof typeof PASTRY_RECIPES | undefined;
let sameGuestDrinkRepeatCount = 0;

for (let i = 15; i < 65; i++) {
  const o = generateOrder(i, 'sunny', prevWaveGuest, {
    previousDrinkId: prevWaveDrink,
    previousPastryId: prevWavePastry,
    varietyMemory: mem,
  });
  if (
    !o.isTravelerGuest &&
    o.drinkId !== 'traveler_any' &&
    o.drinkId !== 'secret_daily'
  ) {
    if (mem.lastDrinkByGuest[o.guestId] === o.drinkId) {
      sameGuestDrinkRepeatCount += 1;
    }
    wave1Drinks.add(o.drinkId);
    prevWaveDrink = o.drinkId;
  }
  if (o.pastryId) {
    wave1Pastries.add(o.pastryId);
    prevWavePastry = o.pastryId;
  }
  wave1Guests.add(o.guestId);
  const greet = buildOrderGreeting(
    o,
    o.drinkId !== 'secret_daily' && o.drinkId !== 'traveler_any'
      ? DRINK_RECIPES[o.drinkId].name
      : 'Напій',
    'sunny',
    { recentLines: mem.recentDialogueLines }
  );
  mem = recordOrderInVarietyMemory(mem, o, greet);
  if (REGULAR_GUEST_IDS.includes(o.guestId as (typeof REGULAR_GUEST_IDS)[number])) {
    prevWaveGuest = o.guestId as (typeof REGULAR_GUEST_IDS)[number];
  }
}
assert.equal(
  sameGuestDrinkRepeatCount,
  0,
  `Expected 0 same-guest drink repeats with shuffle-bag memory, got ${sameGuestDrinkRepeatCount}`
);
assert.ok(wave1Drinks.size >= 14, `Expected >=14 distinct drinks in 50 orders, got ${wave1Drinks.size}`);
assert.ok(wave1Pastries.size >= 10, `Expected >=10 distinct pastries in 50 orders, got ${wave1Pastries.size}`);
assert.ok(wave1Guests.size >= 8, `Expected >=8 distinct guests in 50 orders, got ${wave1Guests.size}`);

// Every regular and honorary guest has >= 5 rich greetings and >= 5 rich praises!
for (const gid of [...REGULAR_GUEST_IDS, ...HONORARY_GUEST_IDS]) {
  assert.ok(
    GUEST_GREETING_POOLS[gid].length >= 5,
    `Expected >=5 greetings for ${gid}, got ${GUEST_GREETING_POOLS[gid].length}`
  );
  assert.ok(
    GUEST_PRAISE_POOLS[gid].length >= 5,
    `Expected >=5 praises for ${gid}, got ${GUEST_PRAISE_POOLS[gid].length}`
  );
}

// Repeated calls with recentLines never repeat the same pizza/takeaway greeting or praise!
const recentTestLines: string[] = [];
const uniquePizzaGreetings = new Set<string>();
const uniquePraises = new Set<string>();
for (let k = 0; k < 5; k++) {
  const samplePizzaOrder = {
    id: 500 + k,
    guestId: 'raccoon' as const,
    drinkId: 'hot_chocolate' as const,
    pastryId: 'pizza_margherita' as const,
    isCombo: true,
    weatherAtArrival: 'snowy' as const,
    serviceMode: 'dine-in' as const,
  };
  const g = buildOrderGreeting(samplePizzaOrder, 'Гарячий шоколад', 'snowy', {
    recentLines: recentTestLines,
  });
  uniquePizzaGreetings.add(g);
  recentTestLines.push(g);

  const p = buildOrderPraise(samplePizzaOrder, {
    hasLatteArt: false,
    hasTakeawayDecor: false,
    isSecretDrink: false,
    recentLines: recentTestLines,
  });
  uniquePraises.add(p);
  recentTestLines.push(p);
}
assert.ok(
  uniquePizzaGreetings.size >= 4,
  `Expected >=4 distinct pizza greetings, got ${uniquePizzaGreetings.size}`
);
assert.ok(
  uniquePraises.size >= 4,
  `Expected >=4 distinct praises, got ${uniquePraises.size}`
);

// 24. Concept 2.0 Wave 2: Living Marzipan Pose Machine, Positive-Only Joy Gift Box & Backward-Compatible Care Persistence
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'waiting',
    isGreetingGuest: false,
    isIdleSleep: false,
    isDayComplete: false,
  }),
  'awake'
);
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'waiting',
    isGreetingGuest: true,
    isIdleSleep: false,
  }),
  'wave'
);
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'happy',
    isGreetingGuest: false,
  }),
  'happy'
);
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'no_coffee',
    isGreetingGuest: false,
  }),
  'oops'
);
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'waiting',
    isGreetingGuest: false,
    isIdleSleep: true,
  }),
  'sleeping'
);
assert.equal(
  resolveMarzipanPose({
    isPurring: false,
    emotion: 'waiting',
    isGreetingGuest: false,
    justCaughtSunbeam: true,
    isIdleSleep: true,
  }),
  'happy'
);

// Honorary guests receive warm personalized greeting bubbles from waving Marzipan
const anyutkaWave = getMarzipanCounterBubble({
  pose: 'wave',
  guestId: 'anyutka',
  weather: 'sunny',
  orderId: 3,
  emotion: 'waiting',
});
assert.ok(anyutkaWave && anyutkaWave.includes('Анютк'));
const mariykaWave = getMarzipanCounterBubble({
  pose: 'wave',
  guestId: 'mariyka',
  weather: 'snowy',
  orderId: 4,
  emotion: 'waiting',
});
assert.ok(mariykaWave && mariykaWave.includes('Марійк'));

// Positive-only Joy progression: filling all 3 pillars to 3/3 awards +10 fish Gift Box & resets meters cleanly
let care = { ...DEFAULT_SAVE_STATE.marzipanCare };
for (let i = 0; i < MARZIPAN_JOY_MAX; i++) {
  const r1 = advanceMarzipanJoy(care, 'satiety');
  assert.equal(r1.giftBoxTriggered, false);
  care = r1.nextCare;
}
for (let i = 0; i < MARZIPAN_JOY_MAX; i++) {
  const r2 = advanceMarzipanJoy(care, 'play');
  assert.equal(r2.giftBoxTriggered, false);
  care = r2.nextCare;
}
for (let i = 0; i < MARZIPAN_JOY_MAX - 1; i++) {
  const r3 = advanceMarzipanJoy(care, 'affection');
  assert.equal(r3.giftBoxTriggered, false);
  care = r3.nextCare;
}
const giftResult = advanceMarzipanJoy(care, 'affection');
assert.equal(giftResult.giftBoxTriggered, true);
assert.equal(giftResult.bonusCoins, MARZIPAN_GIFT_BOX_COINS);
assert.equal(giftResult.nextCare.giftBoxesClaimed, 1);
assert.equal(giftResult.nextCare.joySatiety, 0);
assert.equal(giftResult.nextCare.joyPlay, 0);
assert.equal(giftResult.nextCare.joyAffection, 0);

// Legacy v10 saves without Wave 2 MarzipanCareState fields sanitize safely to 0 and round-trip cleanly!
const legacyMarzipanSave = parseAndSanitizeSave({
  version: 10,
  coins: 88,
  marzipanCare: {
    treatsGiven: 4,
    yarnGamesPlayed: 2,
    petsCount: 9,
    lastPlayRewardDay: 1,
  },
});
assert.equal(legacyMarzipanSave.ok, true);
if (legacyMarzipanSave.ok) {
  assert.equal(legacyMarzipanSave.state.marzipanCare.treatsGiven, 4);
  assert.equal(legacyMarzipanSave.state.marzipanCare.brushCount, 0);
  assert.equal(legacyMarzipanSave.state.marzipanCare.sunbeamCatches, 0);
  assert.equal(legacyMarzipanSave.state.marzipanCare.joySatiety, 0);
  assert.equal(legacyMarzipanSave.state.marzipanCare.giftBoxesClaimed, 0);
}

const careRoundTrip = importSaveJson(
  exportSaveJson({
    ...DEFAULT_SAVE_STATE,
    marzipanCare: {
      ...DEFAULT_SAVE_STATE.marzipanCare,
      brushCount: 6,
      sunbeamCatches: 5,
      joySatiety: 2,
      joyPlay: 3,
      joyAffection: 1,
      giftBoxesClaimed: 2,
    },
  })
);
assert.equal(careRoundTrip.ok, true);
if (careRoundTrip.ok) {
  assert.equal(careRoundTrip.state.marzipanCare.brushCount, 6);
  assert.equal(careRoundTrip.state.marzipanCare.sunbeamCatches, 5);
  assert.equal(careRoundTrip.state.marzipanCare.joySatiety, 2);
  assert.equal(careRoundTrip.state.marzipanCare.joyPlay, 3);
  assert.equal(careRoundTrip.state.marzipanCare.joyAffection, 1);
  assert.equal(careRoundTrip.state.marzipanCare.giftBoxesClaimed, 2);
}

// 25. Concept 2.0 Wave 3: Expanded Wardrobe (9 accessories) & Cozy Interior Decor (6 items) Persistence
const wave3SaveRoundTrip = importSaveJson(
  exportSaveJson({
    ...DEFAULT_SAVE_STATE,
    ownedAccessories: [
      'straw_hat',
      'flower_crown',
      'star_glasses',
      'bell_collar',
    ],
    equippedAccessories: {
      head: 'flower_crown',
      eyes: 'star_glasses',
      neck: 'bell_collar',
    },
    ownedDecor: ['cozy_lamp', 'hanging_fern'],
    enabledDecor: ['cozy_lamp', 'hanging_fern'],
  })
);
assert.equal(wave3SaveRoundTrip.ok, true);
if (wave3SaveRoundTrip.ok) {
  assert.equal(wave3SaveRoundTrip.state.equippedAccessories.head, 'flower_crown');
  assert.equal(wave3SaveRoundTrip.state.equippedAccessories.eyes, 'star_glasses');
  assert.equal(wave3SaveRoundTrip.state.equippedAccessories.neck, 'bell_collar');
  assert.deepEqual(wave3SaveRoundTrip.state.enabledDecor, [
    'cozy_lamp',
    'hanging_fern',
  ]);
}

// 26. Concept 2.0 Wave 4: Windowsill Garden, Summer Terrace & Create-Your-Own-Friend
let garden = createInitialGardenState();
assert.equal(countRipeGardenPlants(garden), 0);
const w1 = waterGardenPlant(garden, 'strawberry');
assert.equal(w1.grew, true);
assert.equal(w1.nowRipe, true);
garden = w1.nextState;
assert.equal(countRipeGardenPlants(garden), 1);

const h1 = harvestGardenPlant(garden, 'strawberry');
assert.equal(h1.harvested, true);
assert.equal(h1.coinsEarned, GARDEN_HARVEST_COINS);
assert.equal(h1.nextState.slots.strawberry, 1);
assert.equal(h1.nextState.harvestCount, 1);
assert.equal(h1.nextState.freshHarvestCharges, 1);

const nurtured = nurtureGardenOnServe(h1.nextState);
assert.equal(nurtured.slots.mint, 2);

// Custom Friend forced spawn + personalized greeting + validation
const customOrder = generateOrder(12, 'sunny', 'puh', {
  customFriend: { ...DEFAULT_CUSTOM_FRIEND_DRAFT, name: 'Пломбір' },
  forceCustomFriend: true,
});
assert.equal(customOrder.guestId, 'custom_friend');
assert.equal(customOrder.drinkId, DEFAULT_CUSTOM_FRIEND_DRAFT.favoriteDrinkId);
assert.equal(customOrder.pastryId, DEFAULT_CUSTOM_FRIEND_DRAFT.favoritePastryId);
const customGreeting = buildOrderGreeting(
  customOrder,
  DRINK_RECIPES[customOrder.drinkId as keyof typeof DRINK_RECIPES].name,
  'sunny',
  { customFriendName: 'Пломбір' }
);
assert.ok(customGreeting.includes('Пломбір'));

// Wave 4 save persistence & legacy fallback
const legacyNoWave4 = parseAndSanitizeSave({ version: 10, coins: 90 });
assert.equal(legacyNoWave4.ok, true);
if (legacyNoWave4.ok) {
  assert.equal(legacyNoWave4.state.cafeArea, 'hall');
  assert.equal(legacyNoWave4.state.customFriend, null);
  assert.equal(legacyNoWave4.state.windowsillGarden.harvestCount, 0);
}

const wave4RoundTrip = importSaveJson(
  exportSaveJson({
    ...DEFAULT_SAVE_STATE,
    cafeArea: 'terrace',
    windowsillGarden: nurtured,
    customFriend: { ...DEFAULT_CUSTOM_FRIEND_DRAFT, name: 'Хмаринка', species: 'fox', accessory: 'crown' },
  })
);
assert.equal(wave4RoundTrip.ok, true);
if (wave4RoundTrip.ok) {
  assert.equal(wave4RoundTrip.state.cafeArea, 'terrace');
  assert.equal(wave4RoundTrip.state.windowsillGarden.harvestCount, 1);
  assert.equal(wave4RoundTrip.state.windowsillGarden.freshHarvestCharges, 1);
  assert.equal(wave4RoundTrip.state.customFriend?.name, 'Хмаринка');
  assert.equal(wave4RoundTrip.state.customFriend?.species, 'fox');
  assert.equal(wave4RoundTrip.state.customFriend?.accessory, 'crown');
}

// 27. Wave 5 Studio Voice Routing (Zero browser SpeechSynthesis fallback for any riddle/gift/story!)
assert.equal(VOICE_CLIP_MANIFEST.length, 164);
for (const guestId of ['puh', 'miya', 'luna', 'persyk', 'marsel', 'sofiya'] as const) {
  const riddleClips = buildOrderVoiceClips({
    id: 500,
    guestId,
    drinkId: 'cocoa_marshmallow',
    isCombo: false,
    weatherAtArrival: 'sunny',
    serviceMode: 'dine-in',
    isMoodRiddle: true,
  });
  assert.deepEqual(riddleClips, [`riddle_${guestId}`]);
  assert.ok(VOICE_CLIP_TEXT[riddleClips[0]], `Missing riddle text for ${guestId}`);
}
for (const momentId of [
  'persyk_to_sofiya',
  'miya_to_puh',
  'luna_to_marsel',
  'sofiya_to_miya',
] as const) {
  for (const role of ['send', 'receive'] as const) {
    const giftClips = buildOrderVoiceClips({
      id: 501,
      guestId: 'puh',
      drinkId: 'babyccino',
      isCombo: false,
      weatherAtArrival: 'sunny',
      serviceMode: 'dine-in',
      friendGiftMomentId: momentId,
      friendGiftRole: role,
    });
    assert.deepEqual(giftClips, [`gift_${momentId}_${role}`]);
    assert.ok(VOICE_CLIP_TEXT[giftClips[0]], `Missing gift text for ${momentId}/${role}`);
  }
}

console.log('ALL_DOMAIN_TESTS_PASSED');
