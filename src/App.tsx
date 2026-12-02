import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  CafeHallScene,
  type CelebrationBanner,
} from './components/cafe/CafeHallScene';
import { TopBar } from './components/cafe/TopBar';
import { ColdDrinksStation } from './components/stations/ColdDrinksStation';
import { HotDrinksStation } from './components/stations/HotDrinksStation';
import { PastryStation } from './components/stations/PastryStation';
import { StationTabs } from './components/stations/StationTabs';
import {
  BEST_FRIEND_THRESHOLD,
  GUESTS,
  REGULAR_GUEST_IDS,
  buildOrderGreeting,
  buildOrderPraise,
  createEmptyVarietyMemory,
  generateOrder,
  isBestFriend,
  recordOrderInVarietyMemory,
  type OrderVarietyMemory,
} from './data/guests';
import {
  HOT_INGREDIENTS,
  canDoLatteArt,
  getOrderDrinkName,
  getOrderDrinkTab,
  hasBlenderIngredients,
  hasHotIngredients,
  hasTallIngredients,
  isPizzaRecipeId,
  validateOrder,
} from './data/recipes';
import { MARZIPAN_WARDROBE } from './data/shop';
import { RARE_STICKER_CATALOG, RARE_STICKER_ORDER } from './data/stickers';
import { getNextWeather } from './data/weather';
import {
  getBlenderIngredientClip,
  getDonutGlazeClip,
  getHotIngredientClip,
  getTallIngredientClip,
  type VoiceClipId,
} from './data/voiceManifest';
import { sound } from './services/sound';
import { buildOrderVoiceClips, voice } from './services/voice';
import type { BirthdayModalMode } from './components/modals/BirthdayStoryModal';
import type {
  DayJournalMode,
  DayJournalTab,
} from './components/modals/DayJournalModal';
import type { RecipeMysteryModalMode } from './components/modals/RecipeMysteryModal';
import type { StarlightModalMode } from './components/modals/StarlightStoryModal';
import type { ExpeditionModalMode } from './components/modals/TravelerExpeditionModal';
import { BIRTHDAY_THEMES } from './data/birthdayStory';
import { DEFAULT_CAFE_LETTERS } from './data/letters';
import {
  FRIEND_GIFT_BONUS_COINS,
  FRIENDSHIP_MOMENTS,
  MOOD_RIDDLE_BONUS_COINS,
  buildAmbientObservation,
} from './data/livingFriendship';
import { MYSTERY_FINALE_BONUS_COINS } from './data/recipeMystery';
import { STARLIGHT_FINALE_BONUS_COINS } from './data/starlightStory';
import {
  EXPEDITION_FINALE_BONUS_COINS,
  TRAVELER_ROUTES,
} from './data/travelerExpedition';
import {
  DEFAULT_MARZIPAN_CARE,
  DEFAULT_SAVE_STATE,
  DEFAULT_WALL_ART,
  loadCafeSaveWithStatus,
  saveCafeProgress,
} from './services/storage';
import type {
  BirthdayThemeId,
  BlenderIngredientId,
  CafeDecorId,
  CafeLetter,
  CafeSaveState,
  CustomFriendProfile,
  DayProgressState,
  DonutGlaze,
  ExpeditionDay2ChoiceId,
  GardenPlantId,
  GuestEmotion,
  HotIngredientId,
  LivingFriendshipState,
  LunaStarlightStoryState,
  MarzipanAccessoryId,
  MysteryDay1ChoiceId,
  MysteryDay2ChoiceId,
  Order,
  PizzaToppingId,
  PreparedDrink,
  PreparedPastry,
  PuhBirthdayStoryState,
  RecipeMysteryStoryState,
  SecretDrinkRecipe,
  StarlightDay1ChoiceId,
  StarlightDay2ChoiceId,
  StationTab,
  TakeawayDecoration,
  TallGlassIngredientId,
  TravelerExpeditionStoryState,
  TravelerRouteId,
  UnlockableRecipeId,
  WaffleTopping,
  WallArtState,
  WeatherType,
} from './types/game';
import {
  advanceBirthdayStageOnNextMorning,
  createInitialBirthdayStoryState,
  getActiveBirthdayDecor,
  getBirthdayOrderRoleForSlot,
  markBirthdayStoryOrderServed,
  settleBirthdayChapterAtEvening,
  startBirthdayChapter,
} from './utils/birthdayStory';
import {
  advanceToNextDay,
  completeDayIntoEvening,
  createFreshDayProgress,
  isDayTargetReached,
  isLateAfternoon,
  recordServedGuestInDay,
} from './utils/dayDirector';
import {
  getUnlockedLetters,
  getUnreadLettersCount,
  loadLocalLettersCatalog,
} from './utils/letters';
import { computeGuidedHint } from './utils/guidedHints';
import {
  completeReceivedFriendGift,
  createInitialLivingFriendshipState,
  recordSentFriendGift,
  recordSolvedMoodRiddle,
} from './utils/livingFriendship';
import {
  FRESH_HARVEST_SERVE_BONUS,
  countRipeGardenPlants,
  createInitialGardenState,
  harvestGardenPlant,
  nurtureGardenOnServe,
  waterGardenPlant,
} from './utils/garden';
import {
  MARZIPAN_IDLE_SLEEP_MS,
  MARZIPAN_SUNBEAM_COINS,
  advanceMarzipanJoy,
  getMarzipanCounterBubble,
  resolveMarzipanPose,
  type MarzipanTreatId,
} from './utils/marzipanLife';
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
} from './utils/recipeMystery';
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
} from './utils/starlightStory';
import {
  advanceExpeditionStageOnNextMorning,
  createInitialExpeditionStoryState,
  getExpeditionOrderRoleForSlot,
  isTravelerMochaUnlocked,
  markExpeditionStepServed,
  recordExpeditionDay2Choice,
  settleExpeditionAtEvening,
  startExpeditionChapter,
} from './utils/travelerExpedition';

const INTRO_SEEN_STORAGE_KEY = 'mur_late_intro_seen_v1';

function hasSeenIntroFlag(): boolean {
  try {
    return window.localStorage.getItem(INTRO_SEEN_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeenFlag(): void {
  try {
    window.localStorage.setItem(INTRO_SEEN_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
}

// Lazy-loaded modal flows so initial mobile bundle stays light & fast
const RecipeBookModal = lazy(() =>
  import('./components/modals/RecipeBookModal').then((m) => ({
    default: m.RecipeBookModal,
  }))
);
const LatteArtModal = lazy(() =>
  import('./components/modals/LatteArtModal').then((m) => ({
    default: m.LatteArtModal,
  }))
);
const TakeawayCupModal = lazy(() =>
  import('./components/modals/TakeawayCupModal').then((m) => ({
    default: m.TakeawayCupModal,
  }))
);
const SecretDrinkModal = lazy(() =>
  import('./components/modals/SecretDrinkModal').then((m) => ({
    default: m.SecretDrinkModal,
  }))
);
const ShopModal = lazy(() =>
  import('./components/modals/ShopModal').then((m) => ({
    default: m.ShopModal,
  }))
);
const FriendshipAlbumModal = lazy(() =>
  import('./components/modals/FriendshipAlbumModal').then((m) => ({
    default: m.FriendshipAlbumModal,
  }))
);
const BackupModal = lazy(() =>
  import('./components/modals/BackupModal').then((m) => ({
    default: m.BackupModal,
  }))
);
const DayJournalModal = lazy(() =>
  import('./components/modals/DayJournalModal').then((m) => ({
    default: m.DayJournalModal,
  }))
);
const BirthdayStoryModal = lazy(() =>
  import('./components/modals/BirthdayStoryModal').then((m) => ({
    default: m.BirthdayStoryModal,
  }))
);
const WallArtModal = lazy(() =>
  import('./components/modals/WallArtModal').then((m) => ({
    default: m.WallArtModal,
  }))
);
const MarzipanCareModal = lazy(() =>
  import('./components/modals/MarzipanCareModal').then((m) => ({
    default: m.MarzipanCareModal,
  }))
);
const HowToPlayModal = lazy(() =>
  import('./components/modals/HowToPlayModal').then((m) => ({
    default: m.HowToPlayModal,
  }))
);
const RecipeMysteryModal = lazy(() =>
  import('./components/modals/RecipeMysteryModal').then((m) => ({
    default: m.RecipeMysteryModal,
  }))
);
const StarlightStoryModal = lazy(() =>
  import('./components/modals/StarlightStoryModal').then((m) => ({
    default: m.StarlightStoryModal,
  }))
);
const TravelerExpeditionModal = lazy(() =>
  import('./components/modals/TravelerExpeditionModal').then((m) => ({
    default: m.TravelerExpeditionModal,
  }))
);
const WindowsillGardenModal = lazy(() =>
  import('./components/modals/WindowsillGardenModal').then((m) => ({
    default: m.WindowsillGardenModal,
  }))
);
const CustomFriendModal = lazy(() =>
  import('./components/modals/CustomFriendModal').then((m) => ({
    default: m.CustomFriendModal,
  }))
);

function buildBirthdayOrderOpt(
  story: PuhBirthdayStoryState,
  dayProgress: DayProgressState
) {
  if (!story.theme) return null;
  const role = getBirthdayOrderRoleForSlot(
    story,
    dayProgress.guestsServedToday.length,
    dayProgress.guestsTarget
  );
  return role ? { role, theme: story.theme } : null;
}

function buildMysteryOrderOpt(
  story: RecipeMysteryStoryState,
  dayProgress: DayProgressState
) {
  const role = getMysteryOrderRoleForSlot(
    story,
    dayProgress.guestsServedToday.length
  );
  return role ? { role, day1Choice: story.day1Choice } : null;
}

function buildStarlightOrderOpt(
  story: LunaStarlightStoryState,
  dayProgress: DayProgressState
) {
  const role = getStarlightOrderRoleForSlot(
    story,
    dayProgress.guestsServedToday.length
  );
  return role ? { role } : null;
}

function buildExpeditionOrderOpt(
  story: TravelerExpeditionStoryState,
  dayProgress: DayProgressState
) {
  if (!story.route) return null;
  const role = getExpeditionOrderRoleForSlot(
    story,
    dayProgress.guestsServedToday.length
  );
  return role ? { role, route: story.route } : null;
}

export function App() {
  // Safe initial load from localStorage (never silently overwrites corrupted or future-version saves!)
  const [initialLoad] = useState(() => {
    const loaded = loadCafeSaveWithStatus();
    sound.setMuted(loaded.state.muted);
    voice.setMuted(loaded.state.muted);
    // Reload-safe evening recovery: if player served 5/5 guests & reloaded before evening opened,
    // settle evening & birthday chapter idempotently ONCE without duplicating bonus coins or diary history.
    if (
      loaded.state.dayProgress.phase === 'open' &&
      isDayTargetReached(loaded.state.dayProgress)
    ) {
      const { nextStory, finaleBonusCoins, eveningHighlightOverride } =
        settleBirthdayChapterAtEvening(loaded.state.puhBirthday);
      const mysteryEvening = settleRecipeMysteryAtEvening(
        loaded.state.recipeMystery
      );
      const starlightEvening = settleStarlightAtEvening(
        loaded.state.lunaStarlight
      );
      const expeditionEvening = settleExpeditionAtEvening(
        loaded.state.travelerExpedition
      );
      const { nextDay, nextHistory, bonusCoins } = completeDayIntoEvening(
        loaded.state.dayProgress,
        loaded.state.dayHistory,
        loaded.state.weather,
        eveningHighlightOverride ??
          mysteryEvening.eveningHighlightOverride ??
          starlightEvening.eveningHighlightOverride ??
          expeditionEvening.eveningHighlightOverride
      );
      return {
        ...loaded,
        state: {
          ...loaded.state,
          coins: loaded.state.coins + bonusCoins + finaleBonusCoins,
          dayProgress: nextDay,
          dayHistory: nextHistory,
          puhBirthday: nextStory,
          recipeMystery: mysteryEvening.nextStory,
          lunaStarlight: starlightEvening.nextStory,
          travelerExpedition: expeditionEvening.nextStory,
        },
        forceInitialPersist: true,
      };
    }
    return { ...loaded, forceInitialPersist: false };
  });

  const [saveState, setSaveState] = useState<CafeSaveState>(initialLoad.state);
  const canAutoSaveRef = useRef<boolean>(initialLoad.canAutoSave);
  const [storageWarning, setStorageWarning] = useState<string | null>(() => {
    if (initialLoad.status === 'newer_version') {
      return 'Знайдено збереження з новішої версії гри. Його резервну копію збережено — автозапис призупинено, доки ти не відновиш або не скинеш прогрес у «💾 Сейв».';
    }
    if (initialLoad.status === 'corrupted') {
      return 'Попереднє збереження було пошкоджене (оригінал збережено в резервному ключі). Можеш завантажити резервний файл у «💾 Сейв».';
    }
    return null;
  });

  // Current order & guest mood
  const [order, setOrder] = useState<Order>(() =>
    generateOrder(
      initialLoad.state.servedCount + 1,
      initialLoad.state.weather,
      undefined,
      {
        secretDrink: initialLoad.state.secretDrink,
        unlockedRecipes: initialLoad.state.unlockedRecipes,
        birthdayStory: buildBirthdayOrderOpt(
          initialLoad.state.puhBirthday,
          initialLoad.state.dayProgress
        ),
        mysteryStory: buildMysteryOrderOpt(
          initialLoad.state.recipeMystery,
          initialLoad.state.dayProgress
        ),
        starlightStory: buildStarlightOrderOpt(
          initialLoad.state.lunaStarlight,
          initialLoad.state.dayProgress
        ),
        expeditionStory: buildExpeditionOrderOpt(
          initialLoad.state.travelerExpedition,
          initialLoad.state.dayProgress
        ),
        goldenCocoaUnlocked: isGoldenCocoaUnlocked(
          initialLoad.state.recipeMystery
        ),
        starlightCocktailUnlocked: isStarlightCocktailUnlocked(
          initialLoad.state.lunaStarlight
        ),
        travelerMochaUnlocked: isTravelerMochaUnlocked(
          initialLoad.state.travelerExpedition
        ),
        livingFriendship: initialLoad.state.livingFriendship,
      }
    )
  );
  const [emotion, setEmotion] = useState<GuestEmotion>('waiting');
  const [speechText, setSpeechText] = useState<string>(() =>
    buildOrderGreeting(
      order,
      getOrderDrinkName(order),
      initialLoad.state.weather,
      {
        day1Choice: initialLoad.state.recipeMystery.day1Choice,
        day2Choice: initialLoad.state.recipeMystery.day2Choice,
        starlightDay1Choice: initialLoad.state.lunaStarlight.day1Choice,
        starlightDay2Choice: initialLoad.state.lunaStarlight.day2Choice,
        expeditionDay2Choice: initialLoad.state.travelerExpedition.day2Choice,
        expeditionTravelWish:
          initialLoad.state.travelerExpedition.travelWishText,
      }
    )
  );
  const [lastReward, setLastReward] = useState<number | null>(null);
  const [celebration, setCelebration] = useState<CelebrationBanner | null>(null);
  const [hasNewBestFriend, setHasNewBestFriend] = useState<boolean>(false);

  // Modals & UI state
  const [isRecipeBookOpen, setIsRecipeBookOpen] = useState<boolean>(false);
  const [isLatteArtOpen, setIsLatteArtOpen] = useState<boolean>(false);
  const [isSecretCreatorOpen, setIsSecretCreatorOpen] = useState<boolean>(false);
  const [isShopOpen, setIsShopOpen] = useState<boolean>(false);
  const [shopInitialTab, setShopInitialTab] = useState<
    'wardrobe' | 'decor' | 'recipes'
  >('wardrobe');
  const [isFriendshipAlbumOpen, setIsFriendshipAlbumOpen] =
    useState<boolean>(false);
  const [isBackupOpen, setIsBackupOpen] = useState<boolean>(false);
  const [isDiaryOpen, setIsDiaryOpen] = useState<boolean>(false);
  const [diaryInitialTab, setDiaryInitialTab] =
    useState<DayJournalTab>('stories');
  const [birthdayModalMode, setBirthdayModalMode] =
    useState<BirthdayModalMode | null>(null);
  const [birthdayPostcardTheme, setBirthdayPostcardTheme] =
    useState<BirthdayThemeId | null>(null);
  const [mysteryModalMode, setMysteryModalMode] =
    useState<RecipeMysteryModalMode | null>(null);
  const [starlightModalMode, setStarlightModalMode] =
    useState<StarlightModalMode | null>(null);
  const [expeditionModalMode, setExpeditionModalMode] =
    useState<ExpeditionModalMode | null>(null);
  const [expeditionPostcardRoute, setExpeditionPostcardRoute] =
    useState<TravelerRouteId | null>(null);
  const [isWallArtOpen, setIsWallArtOpen] = useState<boolean>(false);
  const [isMarzipanCareOpen, setIsMarzipanCareOpen] = useState<boolean>(false);
  const [isGardenOpen, setIsGardenOpen] = useState<boolean>(false);
  const [isCustomFriendOpen, setIsCustomFriendOpen] = useState<boolean>(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState<boolean>(
    () => initialLoad.state.servedCount === 0 && !hasSeenIntroFlag()
  );
  const [hintsOverride, setHintsOverride] = useState<{
    orderId: number;
    enabled: boolean;
  } | null>(null);
  const [lettersCatalog, setLettersCatalog] =
    useState<CafeLetter[]>(DEFAULT_CAFE_LETTERS);
  const [pendingTakeawayDrink, setPendingTakeawayDrink] =
    useState<PreparedDrink | null>(null);
  const [pendingTakeawaySource, setPendingTakeawaySource] = useState<
    'hot' | 'cold' | null
  >(null);

  const [activeTab, setActiveTab] = useState<StationTab>('hot');
  const [isWorkbenchOpen, setIsWorkbenchOpen] = useState<boolean>(false);
  const [marzipanPurring, setMarzipanPurring] = useState<boolean>(false);
  const [marzipanWavingOrderId, setMarzipanWavingOrderId] = useState<
    number | null
  >(() => order.id);
  const [marzipanIdleSleep, setMarzipanIdleSleep] = useState<boolean>(false);
  const [counterSunbeamAvailable, setCounterSunbeamAvailable] =
    useState<boolean>(false);
  const [sunbeamJustCaught, setSunbeamJustCaught] = useState<boolean>(false);

  // Serving Tray
  const [trayDrink, setTrayDrink] = useState<PreparedDrink | null>(null);
  const [trayPastry, setTrayPastry] = useState<PreparedPastry | null>(null);

  // Station 1: Hot Drinks + Latte Art
  const [hotIngredients, setHotIngredients] = useState<
    Partial<Record<HotIngredientId, number>>
  >({});
  const [hotLatteArtUrl, setHotLatteArtUrl] = useState<string | undefined>(
    undefined
  );

  // Station 2: Cold Drinks & Blender
  const [coldGlassMode, setColdGlassMode] = useState<
    'empty' | 'cocktail' | 'milkshake'
  >('empty');
  const [cocktailIngredients, setCocktailIngredients] = useState<
    Partial<Record<TallGlassIngredientId, number>>
  >({});
  const [blenderIngredients, setBlenderIngredients] = useState<
    Partial<Record<BlenderIngredientId, number>>
  >({});
  const [pouredMilkshakeIngredients, setPouredMilkshakeIngredients] = useState<
    Partial<Record<BlenderIngredientId, number>>
  >({});
  const [whippedCream, setWhippedCream] = useState<boolean>(false);
  const [isBlending, setIsBlending] = useState<boolean>(false);

  // Station 3: Pastries
  const [selectedPastry, setSelectedPastry] = useState<PreparedPastry | null>(
    null
  );
  const [isOvenWarming, setIsOvenWarming] = useState<boolean>(false);
  const [ovenProgress, setOvenProgress] = useState<number>(0);

  // Refs synced with latest state for timers & StrictMode-pure atomic transitions
  const orderRef = useRef<Order>(order);
  const servedOrderIdRef = useRef<number | null>(null);
  const weatherRef = useRef<WeatherType>(saveState.weather);
  const secretDrinkRef = useRef<SecretDrinkRecipe | null>(saveState.secretDrink);
  const unlockedRecipesRef = useRef<UnlockableRecipeId[]>(
    saveState.unlockedRecipes
  );
  const dayProgressRef = useRef<DayProgressState>(saveState.dayProgress);
  const puhBirthdayRef = useRef<PuhBirthdayStoryState>(saveState.puhBirthday);
  const recipeMysteryRef = useRef<RecipeMysteryStoryState>(
    saveState.recipeMystery
  );
  const lunaStarlightRef = useRef<LunaStarlightStoryState>(
    saveState.lunaStarlight
  );
  const travelerExpeditionRef = useRef<TravelerExpeditionStoryState>(
    saveState.travelerExpedition
  );
  const livingFriendshipRef = useRef<LivingFriendshipState>(
    saveState.livingFriendship
  );
  const kidsModeRef = useRef<boolean>(saveState.kidsMode);
  const customFriendRef = useRef<CustomFriendProfile | null>(
    saveState.customFriend
  );
  const varietyMemoryRef = useRef<OrderVarietyMemory>(
    recordOrderInVarietyMemory(createEmptyVarietyMemory(), order, speechText)
  );
  const forceNextSecretRef = useRef<boolean>(false);
  const forceNextRecipeRef = useRef<UnlockableRecipeId | null>(null);
  const forceNextCustomFriendRef = useRef<boolean>(false);
  const isFirstSaveEffectRef = useRef<boolean>(true);

  useEffect(() => {
    orderRef.current = order;
  }, [order]);

  useEffect(() => {
    weatherRef.current = saveState.weather;
    secretDrinkRef.current = saveState.secretDrink;
    unlockedRecipesRef.current = saveState.unlockedRecipes;
    dayProgressRef.current = saveState.dayProgress;
    puhBirthdayRef.current = saveState.puhBirthday;
    recipeMysteryRef.current = saveState.recipeMystery;
    lunaStarlightRef.current = saveState.lunaStarlight;
    travelerExpeditionRef.current = saveState.travelerExpedition;
    livingFriendshipRef.current = saveState.livingFriendship;
    kidsModeRef.current = saveState.kidsMode;
    customFriendRef.current = saveState.customFriend;
  }, [
    saveState.weather,
    saveState.secretDrink,
    saveState.unlockedRecipes,
    saveState.dayProgress,
    saveState.puhBirthday,
    saveState.recipeMystery,
    saveState.lunaStarlight,
    saveState.travelerExpedition,
    saveState.livingFriendship,
    saveState.kidsMode,
    saveState.customFriend,
  ]);

  // Persist saveState cleanly whenever progress changes (never clobbering unreadable saves on mount!)
  useEffect(() => {
    if (isFirstSaveEffectRef.current) {
      isFirstSaveEffectRef.current = false;
      if (initialLoad.status !== 'migrated' && !initialLoad.forceInitialPersist) {
        return;
      }
    }
    if (!canAutoSaveRef.current) return;
    saveCafeProgress(saveState);
  }, [saveState, initialLoad.status, initialLoad.forceInitialPersist]);

  // Sync Cozy Web Audio Music Box with decor + mute state
  useEffect(() => {
    const shouldPlay =
      !saveState.muted &&
      saveState.enabledDecor.includes('music_box') &&
      saveState.musicBoxPlaying;
    sound.setMusicBoxEnabled(shouldPlay);
    return () => {
      sound.setMusicBoxEnabled(false);
    };
  }, [saveState.muted, saveState.enabledDecor, saveState.musicBoxPlaying]);

  // Load customizable local letters from `public/content/letters.json` with automatic fallback
  useEffect(() => {
    let active = true;
    void loadLocalLettersCatalog().then((loaded) => {
      if (active) setLettersCatalog(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  // Cleanup active timers on unmount
  const marzipanTimerRef = useRef<number | null>(null);
  const sunbeamCaughtTimerRef = useRef<number | null>(null);
  const nextGuestTimerRef = useRef<number | null>(null);
  const blendTimerRef = useRef<number | null>(null);
  const ovenIntervalRef = useRef<number | null>(null);
  const ovenTimerRef = useRef<number | null>(null);
  const celebrationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (marzipanTimerRef.current) window.clearTimeout(marzipanTimerRef.current);
      if (sunbeamCaughtTimerRef.current)
        window.clearTimeout(sunbeamCaughtTimerRef.current);
      if (nextGuestTimerRef.current) window.clearTimeout(nextGuestTimerRef.current);
      if (blendTimerRef.current) window.clearTimeout(blendTimerRef.current);
      if (ovenIntervalRef.current) window.clearInterval(ovenIntervalRef.current);
      if (ovenTimerRef.current) window.clearTimeout(ovenTimerRef.current);
      if (celebrationTimerRef.current)
        window.clearTimeout(celebrationTimerRef.current);
      voice.stop();
    };
  }, []);

  // Wave 2 Living Marzipan: stop waving hello cleanly after a few seconds
  useEffect(() => {
    if (marzipanWavingOrderId === null) return;
    const waveMs = order.isHonoraryGuest ? 4200 : 2900;
    const id = window.setTimeout(() => {
      setMarzipanWavingOrderId(null);
    }, waveMs);
    return () => window.clearTimeout(id);
  }, [marzipanWavingOrderId, order.isHonoraryGuest]);

  // Wave 2 Living Marzipan: only curls up to nap after 45s of calm inactivity
  useEffect(() => {
    let idleTimer = window.setTimeout(() => {
      setMarzipanIdleSleep(true);
    }, MARZIPAN_IDLE_SLEEP_MS);

    const handleActivity = () => {
      setMarzipanIdleSleep((prev) => (prev ? false : prev));
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setMarzipanIdleSleep(true);
      }, MARZIPAN_IDLE_SLEEP_MS);
    };

    window.addEventListener('pointerdown', handleActivity, { passive: true });
    window.addEventListener('keydown', handleActivity);
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
    };
  }, []);

  const showCelebration = useCallback(
    (banner: Omit<CelebrationBanner, 'id'>) => {
      setCelebration({ ...banner, id: Date.now() });
      if (celebrationTimerRef.current) {
        window.clearTimeout(celebrationTimerRef.current);
      }
      celebrationTimerRef.current = window.setTimeout(() => {
        setCelebration(null);
      }, 4200);
    },
    []
  );

  const dayJournalMode: DayJournalMode | null =
    saveState.dayProgress.phase === 'morning'
      ? 'morning'
      : saveState.dayProgress.phase === 'evening'
        ? 'evening'
        : isDiaryOpen
          ? 'diary'
          : null;

  const anyModalOpen =
    isRecipeBookOpen ||
    isLatteArtOpen ||
    isSecretCreatorOpen ||
    isShopOpen ||
    isFriendshipAlbumOpen ||
    isBackupOpen ||
    dayJournalMode !== null ||
    birthdayModalMode !== null ||
    mysteryModalMode !== null ||
    starlightModalMode !== null ||
    expeditionModalMode !== null ||
    isWallArtOpen ||
    isMarzipanCareOpen ||
    isGardenOpen ||
    isCustomFriendOpen ||
    Boolean(pendingTakeawayDrink);

  // Advance to next guest OR settle the Evening Memory Diary when all 5 guests of the day are served
  const goToNextGuest = useCallback(() => {
    if (nextGuestTimerRef.current) {
      window.clearTimeout(nextGuestTimerRef.current);
      nextGuestTimerRef.current = null;
    }

    if (isDayTargetReached(dayProgressRef.current)) {
      canAutoSaveRef.current = true;
      const previewBirthday = settleBirthdayChapterAtEvening(
        puhBirthdayRef.current
      );
      setSaveState((prev) => {
        const { nextStory, finaleBonusCoins, eveningHighlightOverride } =
          settleBirthdayChapterAtEvening(prev.puhBirthday);
        const mysteryEvening = settleRecipeMysteryAtEvening(prev.recipeMystery);
        const starlightEvening = settleStarlightAtEvening(prev.lunaStarlight);
        const expeditionEvening = settleExpeditionAtEvening(
          prev.travelerExpedition
        );
        const { nextDay, nextHistory, bonusCoins } = completeDayIntoEvening(
          prev.dayProgress,
          prev.dayHistory,
          prev.weather,
          eveningHighlightOverride ??
            mysteryEvening.eveningHighlightOverride ??
            starlightEvening.eveningHighlightOverride ??
            expeditionEvening.eveningHighlightOverride
        );
        return {
          ...prev,
          coins: prev.coins + bonusCoins + finaleBonusCoins,
          dayProgress: nextDay,
          dayHistory: nextHistory,
          puhBirthday: nextStory,
          recipeMystery: mysteryEvening.nextStory,
          lunaStarlight: starlightEvening.nextStory,
          travelerExpedition: expeditionEvening.nextStory,
        };
      });
      setEmotion('waiting');
      setLastReward(null);
      setTrayDrink(null);
      setTrayPastry(null);
      sound.playBestFriendFanfare();
      if (previewBirthday.justCompletedFinale && previewBirthday.nextStory.theme) {
        const tm = BIRTHDAY_THEMES[previewBirthday.nextStory.theme];
        showCelebration({
          icon: '🎂',
          title: `З Днем народження, Пух! (${tm.shortTitle})`,
          subtitle: 'Пам’ятна листівка збережена в Щоденнику + 40 🐟!',
          tone: 'friend',
        });
      }
      return;
    }

    const prevOrder = orderRef.current;
    const currentWeather = weatherRef.current;
    const currentSecret = secretDrinkRef.current;
    const currentUnlocked = unlockedRecipesRef.current;
    const forceSecret = forceNextSecretRef.current && Boolean(currentSecret);
    forceNextSecretRef.current = false;
    const forceRecipe = forceNextRecipeRef.current;
    forceNextRecipeRef.current = null;
    const forceCustom =
      forceNextCustomFriendRef.current && Boolean(customFriendRef.current?.enabled);

    const next = generateOrder(
      prevOrder.id + 1,
      currentWeather,
      prevOrder.guestId,
      {
        secretDrink: currentSecret,
        forceSecretDrink: forceSecret,
        unlockedRecipes: currentUnlocked,
        forceUnlockedRecipe: forceRecipe,
        previousDrinkId: prevOrder.drinkId,
        previousPastryId: prevOrder.pastryId,
        varietyMemory: varietyMemoryRef.current,
        birthdayStory: buildBirthdayOrderOpt(
          puhBirthdayRef.current,
          dayProgressRef.current
        ),
        mysteryStory: buildMysteryOrderOpt(
          recipeMysteryRef.current,
          dayProgressRef.current
        ),
        starlightStory: buildStarlightOrderOpt(
          lunaStarlightRef.current,
          dayProgressRef.current
        ),
        expeditionStory: buildExpeditionOrderOpt(
          travelerExpeditionRef.current,
          dayProgressRef.current
        ),
        goldenCocoaUnlocked: isGoldenCocoaUnlocked(recipeMysteryRef.current),
        starlightCocktailUnlocked: isStarlightCocktailUnlocked(
          lunaStarlightRef.current
        ),
        travelerMochaUnlocked: isTravelerMochaUnlocked(
          travelerExpeditionRef.current
        ),
        livingFriendship: livingFriendshipRef.current,
        customFriend: customFriendRef.current,
        forceCustomFriend: forceCustom,
      }
    );
    if (next.guestId === 'custom_friend') {
      forceNextCustomFriendRef.current = false;
    }
    orderRef.current = next;
    servedOrderIdRef.current = null;
    const nextGreeting = buildOrderGreeting(
      next,
      getOrderDrinkName(next),
      currentWeather,
      {
        day1Choice: recipeMysteryRef.current.day1Choice,
        day2Choice: recipeMysteryRef.current.day2Choice,
        starlightDay1Choice: lunaStarlightRef.current.day1Choice,
        starlightDay2Choice: lunaStarlightRef.current.day2Choice,
        expeditionDay2Choice: travelerExpeditionRef.current.day2Choice,
        expeditionTravelWish: travelerExpeditionRef.current.travelWishText,
        recentLines: varietyMemoryRef.current.recentDialogueLines,
        customFriendName: customFriendRef.current?.name ?? null,
      }
    );
    varietyMemoryRef.current = recordOrderInVarietyMemory(
      varietyMemoryRef.current,
      next,
      nextGreeting
    );
    setOrder(next);
    setMarzipanWavingOrderId(next.id);
    setMarzipanIdleSleep(false);
    setSpeechText(nextGreeting);
    setEmotion('waiting');
    setLastReward(null);
    setTrayDrink(null);
    setTrayPastry(null);
    if (
      next.isTravelerGuest ||
      next.expeditionRole === 'expedition_day1_pack' ||
      next.expeditionRole === 'expedition_day3_return'
    ) {
      sound.playTravelerBell();
    } else {
      sound.playGuestBell();
    }
    if (kidsModeRef.current) {
      voice.speakOrder(next, nextGreeting);
    }
  }, [showCelebration]);

  // Auto-advance after 2.8s (3.3s in Kids Mode so praise voice finishes) when happy
  useEffect(() => {
    if (emotion !== 'happy' || anyModalOpen) {
      if (nextGuestTimerRef.current) {
        window.clearTimeout(nextGuestTimerRef.current);
        nextGuestTimerRef.current = null;
      }
      return;
    }

    nextGuestTimerRef.current = window.setTimeout(
      () => {
        goToNextGuest();
      },
      saveState.kidsMode ? 3300 : 2800
    );

    return () => {
      if (nextGuestTimerRef.current) {
        window.clearTimeout(nextGuestTimerRef.current);
        nextGuestTimerRef.current = null;
      }
    };
  }, [emotion, anyModalOpen, goToNextGuest, saveState.kidsMode]);

  // StrictMode-pure handlers (zero side effects inside state updaters!)
  const handleCycleWeather = () => {
    sound.playPop();
    const nextWeather = getNextWeather(weatherRef.current);
    weatherRef.current = nextWeather;
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({ ...prev, weather: nextWeather }));
    if (emotion === 'waiting') {
      const currentOrder = orderRef.current;
      setSpeechText(
        buildOrderGreeting(
          currentOrder,
          getOrderDrinkName(currentOrder),
          nextWeather,
          {
            day1Choice: recipeMysteryRef.current.day1Choice,
            day2Choice: recipeMysteryRef.current.day2Choice,
            starlightDay1Choice: lunaStarlightRef.current.day1Choice,
            starlightDay2Choice: lunaStarlightRef.current.day2Choice,
            expeditionDay2Choice: travelerExpeditionRef.current.day2Choice,
            expeditionTravelWish: travelerExpeditionRef.current.travelWishText,
          }
        )
      );
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !saveState.muted;
    sound.setMuted(nextMuted);
    voice.setMuted(nextMuted);
    if (!nextMuted) sound.playPop();
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({ ...prev, muted: nextMuted }));
  };

  const handleToggleKidsMode = () => {
    sound.playPop();
    const nextKidsMode = !saveState.kidsMode;
    kidsModeRef.current = nextKidsMode;
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({ ...prev, kidsMode: nextKidsMode }));
    setHintsOverride(null);
    if (nextKidsMode) {
      const currentOrder = orderRef.current;
      const isScripted = Boolean(
        currentOrder.birthdayStoryRole ||
          currentOrder.mysteryRole ||
          currentOrder.starlightRole ||
          currentOrder.expeditionRole ||
          currentOrder.friendGiftRole ||
          currentOrder.isMoodRiddle
      );
      if (isScripted) {
        voice.playClip('kids_mode_on');
      } else {
        void voice.playClips([
          'kids_mode_on',
          ...buildOrderVoiceClips(currentOrder),
        ]);
      }
    } else {
      voice.stop();
    }
  };

  // Wave 2 Living Marzipan: playful dancing golden butterfly/sunbeam on the counter every ~26s
  useEffect(() => {
    if (anyModalOpen || marzipanIdleSleep || isDayTargetReached(saveState.dayProgress)) {
      return;
    }
    if (counterSunbeamAvailable) {
      const hideId = window.setTimeout(() => {
        setCounterSunbeamAvailable(false);
      }, 14_000);
      return () => window.clearTimeout(hideId);
    }
    const spawnId = window.setTimeout(() => {
      setCounterSunbeamAvailable(true);
    }, 26_000);
    return () => window.clearTimeout(spawnId);
  }, [anyModalOpen, marzipanIdleSleep, counterSunbeamAvailable, saveState.dayProgress]);

  const handlePetMarzipan = () => {
    sound.playPurr();
    setMarzipanPurring(true);
    setMarzipanIdleSleep(false);
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      marzipanCare: {
        ...prev.marzipanCare,
        petsCount: prev.marzipanCare.petsCount + 1,
      },
    }));
    if (marzipanTimerRef.current) window.clearTimeout(marzipanTimerRef.current);
    marzipanTimerRef.current = window.setTimeout(() => {
      setMarzipanPurring(false);
    }, 1700);
  };

  const handleCatchCounterSunbeam = () => {
    if (!counterSunbeamAvailable) return;
    setCounterSunbeamAvailable(false);
    setSunbeamJustCaught(true);
    setMarzipanIdleSleep(false);
    sound.playBrushSparkle(3);
    sound.playPurr();
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      coins: prev.coins + MARZIPAN_SUNBEAM_COINS,
      marzipanCare: {
        ...prev.marzipanCare,
        sunbeamCatches: prev.marzipanCare.sunbeamCatches + 1,
      },
    }));
    if (sunbeamCaughtTimerRef.current) {
      window.clearTimeout(sunbeamCaughtTimerRef.current);
    }
    sunbeamCaughtTimerRef.current = window.setTimeout(() => {
      setSunbeamJustCaught(false);
    }, 1800);
  };

  // --- Step 06 & Wave 2: Personalization & Marzipan Care Handlers (StrictMode-pure) ---
  const handleMarkLetterRead = (letterId: string) => {
    if (saveState.readLetterIds.includes(letterId)) return;
    canAutoSaveRef.current = true;
    setSaveState((prev) =>
      prev.readLetterIds.includes(letterId)
        ? prev
        : { ...prev, readLetterIds: [...prev.readLetterIds, letterId] }
    );
  };

  const handleSaveWallArt = (nextArt: WallArtState) => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({ ...prev, wallArt: nextArt }));
    setIsWallArtOpen(false);
    sound.playSecretSaved();
    if (nextArt.visible && nextArt.dataUrl) {
      showCelebration({
        icon: '🖼️',
        title: nextArt.title
          ? `Картину «${nextArt.title}» повішено!`
          : 'Твою картину повішено в кав’ярні!',
        subtitle: 'Вона тепер прикрашає стіну — натисни на неї, щоб домалювати!',
        tone: 'friend',
      });
    }
  };

  const handleGiveMarzipanTreat = (
    _treatId: MarzipanTreatId,
    cost: number
  ): boolean => {
    if (cost > 0 && saveState.coins < cost) return false;
    const previewJoy = advanceMarzipanJoy(saveState.marzipanCare, 'satiety');
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (cost > 0 && prev.coins < cost) return prev;
      const joy = advanceMarzipanJoy(prev.marzipanCare, 'satiety');
      return {
        ...prev,
        coins: prev.coins - cost + joy.bonusCoins,
        marzipanCare: {
          ...joy.nextCare,
          treatsGiven: joy.nextCare.treatsGiven + 1,
        },
      };
    });
    return previewJoy.giftBoxTriggered;
  };

  const handleCompleteYarnRound = (): {
    gotDailyBonus: boolean;
    giftBoxTriggered: boolean;
  } => {
    const currentDay = saveState.dayProgress.dayNumber;
    const deservesDailyBonus =
      saveState.marzipanCare.lastPlayRewardDay < currentDay;
    const previewJoy = advanceMarzipanJoy(saveState.marzipanCare, 'play');
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      const canClaim =
        prev.marzipanCare.lastPlayRewardDay < prev.dayProgress.dayNumber;
      const joy = advanceMarzipanJoy(prev.marzipanCare, 'play');
      return {
        ...prev,
        coins: prev.coins + (canClaim ? 5 : 0) + joy.bonusCoins,
        marzipanCare: {
          ...joy.nextCare,
          yarnGamesPlayed: joy.nextCare.yarnGamesPlayed + 1,
          lastPlayRewardDay: canClaim
            ? prev.dayProgress.dayNumber
            : joy.nextCare.lastPlayRewardDay,
        },
      };
    });
    return {
      gotDailyBonus: deservesDailyBonus,
      giftBoxTriggered: previewJoy.giftBoxTriggered,
    };
  };

  const handleCompleteSunbeamRound = (): boolean => {
    const previewJoy = advanceMarzipanJoy(saveState.marzipanCare, 'play');
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      const joy = advanceMarzipanJoy(prev.marzipanCare, 'play');
      return {
        ...prev,
        coins: prev.coins + joy.bonusCoins,
        marzipanCare: {
          ...joy.nextCare,
          sunbeamCatches: joy.nextCare.sunbeamCatches + 1,
        },
      };
    });
    return previewJoy.giftBoxTriggered;
  };

  const handleCompleteBrushRound = (): boolean => {
    const previewJoy = advanceMarzipanJoy(saveState.marzipanCare, 'affection');
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      const joy = advanceMarzipanJoy(prev.marzipanCare, 'affection');
      return {
        ...prev,
        coins: prev.coins + joy.bonusCoins,
        marzipanCare: {
          ...joy.nextCare,
          brushCount: joy.nextCare.brushCount + 1,
        },
      };
    });
    return previewJoy.giftBoxTriggered;
  };

  // --- Wave 4 (Stage 5+): Summer Terrace, Windowsill Garden & Create-Your-Own-Friend ---
  const handleToggleCafeArea = () => {
    sound.playPop();
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      cafeArea: prev.cafeArea === 'terrace' ? 'hall' : 'terrace',
    }));
  };

  const handleWaterGardenPlant = (
    plantId: GardenPlantId
  ): { grew: boolean; nowRipe: boolean } => {
    const preview = waterGardenPlant(saveState.windowsillGarden, plantId);
    if (!preview.grew) return { grew: false, nowRipe: preview.nowRipe };
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      windowsillGarden: waterGardenPlant(prev.windowsillGarden, plantId).nextState,
    }));
    return { grew: preview.grew, nowRipe: preview.nowRipe };
  };

  const handleHarvestGardenPlant = (
    plantId: GardenPlantId
  ): { harvested: boolean; coinsEarned: number } => {
    const preview = harvestGardenPlant(saveState.windowsillGarden, plantId);
    if (!preview.harvested) return { harvested: false, coinsEarned: 0 };
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      const res = harvestGardenPlant(prev.windowsillGarden, plantId);
      if (!res.harvested) return prev;
      return {
        ...prev,
        coins: prev.coins + res.coinsEarned,
        windowsillGarden: res.nextState,
      };
    });
    return { harvested: true, coinsEarned: preview.coinsEarned };
  };

  const handleSaveCustomFriend = (profile: CustomFriendProfile) => {
    canAutoSaveRef.current = true;
    customFriendRef.current = profile;
    forceNextCustomFriendRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      customFriend: profile,
    }));
    setIsCustomFriendOpen(false);
    setIsFriendshipAlbumOpen(false);
    showCelebration({
      icon: '🎨',
      title: `Знайомся: ${profile.name} уже йде в «Мур-Лате»!`,
      subtitle: 'Твій створений друг завітає за своїм улюбленим частуванням! 💖',
      tone: 'friend',
    });

    // If waiting on a normal non-story guest, invite the brand-new custom friend right away!
    const cur = orderRef.current;
    const isStoryOrder = Boolean(
      cur.birthdayStoryRole ||
        cur.mysteryRole ||
        cur.starlightRole ||
        cur.expeditionRole ||
        cur.friendGiftRole ||
        cur.isMoodRiddle
    );
    if (
      emotion === 'waiting' &&
      !isStoryOrder &&
      saveState.dayProgress.phase === 'open' &&
      !isDayTargetReached(saveState.dayProgress)
    ) {
      forceNextCustomFriendRef.current = false;
      const customOrder = generateOrder(cur.id + 1, weatherRef.current, undefined, {
        customFriend: profile,
        forceCustomFriend: true,
        unlockedRecipes: unlockedRecipesRef.current,
      });
      const greeting = buildOrderGreeting(
        customOrder,
        getOrderDrinkName(customOrder),
        weatherRef.current,
        { customFriendName: profile.name }
      );
      orderRef.current = customOrder;
      servedOrderIdRef.current = null;
      setOrder(customOrder);
      setMarzipanWavingOrderId(customOrder.id);
      setSpeechText(greeting);
      sound.playGuestBell();
    }
  };

  const handleSaveSecretDrink = (recipe: SecretDrinkRecipe) => {
    secretDrinkRef.current = recipe;
    forceNextSecretRef.current = true;
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      secretDrink: recipe,
    }));
    setIsSecretCreatorOpen(false);
  };

  const handleStartMorningDay = () => {
    canAutoSaveRef.current = true;
    dayProgressRef.current = { ...dayProgressRef.current, phase: 'open' };
    setSaveState((prev) => ({
      ...prev,
      dayProgress: { ...prev.dayProgress, phase: 'open' },
    }));
    if (orderRef.current.isTravelerGuest) {
      sound.playTravelerBell();
    } else {
      sound.playGuestBell();
    }
    if (kidsModeRef.current) {
      voice.speakOrder(orderRef.current, speechText);
    }
  };

  const handleAdvanceNextDay = () => {
    const { nextDay, suggestedWeather } = advanceToNextDay(
      saveState.dayProgress
    );
    const nextStory = advanceBirthdayStageOnNextMorning(saveState.puhBirthday);
    const nextMystery = advanceMysteryStageOnNextMorning(
      saveState.recipeMystery
    );
    const nextStarlight = advanceStarlightStageOnNextMorning(
      saveState.lunaStarlight
    );
    const nextExpedition = advanceExpeditionStageOnNextMorning(
      saveState.travelerExpedition
    );
    canAutoSaveRef.current = true;
    weatherRef.current = suggestedWeather;
    dayProgressRef.current = nextDay;
    puhBirthdayRef.current = nextStory;
    recipeMysteryRef.current = nextMystery;
    lunaStarlightRef.current = nextStarlight;
    travelerExpeditionRef.current = nextExpedition;

    const freshOrder = generateOrder(
      saveState.servedCount + 1,
      suggestedWeather,
      orderRef.current.guestId,
      {
        secretDrink: secretDrinkRef.current,
        unlockedRecipes: unlockedRecipesRef.current,
        previousDrinkId: orderRef.current.drinkId,
        previousPastryId: orderRef.current.pastryId,
        varietyMemory: varietyMemoryRef.current,
        birthdayStory: buildBirthdayOrderOpt(nextStory, nextDay),
        mysteryStory: buildMysteryOrderOpt(nextMystery, nextDay),
        starlightStory: buildStarlightOrderOpt(nextStarlight, nextDay),
        expeditionStory: buildExpeditionOrderOpt(nextExpedition, nextDay),
        goldenCocoaUnlocked: isGoldenCocoaUnlocked(nextMystery),
        starlightCocktailUnlocked: isStarlightCocktailUnlocked(nextStarlight),
        travelerMochaUnlocked: isTravelerMochaUnlocked(nextExpedition),
        livingFriendship: livingFriendshipRef.current,
      }
    );
    orderRef.current = freshOrder;
    servedOrderIdRef.current = null;
    const freshGreeting = buildOrderGreeting(
      freshOrder,
      getOrderDrinkName(freshOrder),
      suggestedWeather,
      {
        day1Choice: nextMystery.day1Choice,
        day2Choice: nextMystery.day2Choice,
        starlightDay1Choice: nextStarlight.day1Choice,
        starlightDay2Choice: nextStarlight.day2Choice,
        expeditionDay2Choice: nextExpedition.day2Choice,
        expeditionTravelWish: nextExpedition.travelWishText,
        recentLines: varietyMemoryRef.current.recentDialogueLines,
      }
    );
    varietyMemoryRef.current = recordOrderInVarietyMemory(
      varietyMemoryRef.current,
      freshOrder,
      freshGreeting
    );
    setOrder(freshOrder);
    setEmotion('waiting');
    setLastReward(null);
    setTrayDrink(null);
    setTrayPastry(null);
    setSpeechText(freshGreeting);
    setSaveState((prev) => ({
      ...prev,
      weather: suggestedWeather,
      dayProgress: nextDay,
      puhBirthday: nextStory,
      recipeMystery: nextMystery,
      lunaStarlight: nextStarlight,
      travelerExpedition: nextExpedition,
    }));
    sound.playSecretSaved();
  };

  // --- Step 05: Puff's Birthday Story Chapter Handlers ---
  const handleSelectBirthdayTheme = (theme: BirthdayThemeId) => {
    const nextStory = startBirthdayChapter(saveState.puhBirthday, theme);
    canAutoSaveRef.current = true;
    puhBirthdayRef.current = nextStory;
    setSaveState((prev) => ({
      ...prev,
      puhBirthday: startBirthdayChapter(prev.puhBirthday, theme),
    }));
    setBirthdayModalMode(null);
    setIsDiaryOpen(false);
    sound.playSecretSaved();

    const meta = BIRTHDAY_THEMES[theme];
    showCelebration({
      icon: meta.icon,
      title: `Обрано тему: ${meta.title}!`,
      subtitle: 'Святкові прапорці вже у залі! Починаємо День 1/3 підготовки!',
      tone: 'friend',
    });

    // If the player is waiting on a normal guest right now, welcome the Day 1 story helper immediately!
    if (
      emotion === 'waiting' &&
      saveState.dayProgress.phase === 'open' &&
      !isDayTargetReached(saveState.dayProgress)
    ) {
      const storyOrder = generateOrder(
        orderRef.current.id,
        weatherRef.current,
        undefined,
        {
          secretDrink: secretDrinkRef.current,
          unlockedRecipes: unlockedRecipesRef.current,
          birthdayStory: { role: 'prep_day1', theme },
        }
      );
      orderRef.current = storyOrder;
      servedOrderIdRef.current = null;
      setOrder(storyOrder);
      setSpeechText(
        buildOrderGreeting(
          storyOrder,
          getOrderDrinkName(storyOrder),
          weatherRef.current
        )
      );
    }
  };

  const handleToggleBirthdayDecor = () => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      puhBirthday: {
        ...prev.puhBirthday,
        keepDecorEnabled: !prev.puhBirthday.keepDecorEnabled,
      },
    }));
    sound.playPop();
  };

  // --- Chapter 2: «Таємниця загубленого рецепта» Handlers (StrictMode-pure) ---
  const handleOpenStoryHub = (tab: DayJournalTab = 'stories') => {
    sound.playPop();
    setDiaryInitialTab(tab);
    setIsDiaryOpen(true);
  };

  const handleStartRecipeMystery = () => {
    const nextMystery = startRecipeMysteryChapter(saveState.recipeMystery);
    canAutoSaveRef.current = true;
    recipeMysteryRef.current = nextMystery;
    setSaveState((prev) => ({
      ...prev,
      recipeMystery: startRecipeMysteryChapter(prev.recipeMystery),
    }));
    setMysteryModalMode(null);
    setIsDiaryOpen(false);
    sound.playSecretSaved();

    showCelebration({
      icon: '🔍',
      title: 'Глава 2 почалася!',
      subtitle: 'Ведмедик Марсель приніс потертий аркуш — знайдімо всі 3 підказки!',
      tone: 'recipe',
    });

    if (
      emotion === 'waiting' &&
      saveState.dayProgress.phase === 'open' &&
      !isDayTargetReached(saveState.dayProgress)
    ) {
      const mysteryOrder = generateOrder(
        orderRef.current.id,
        weatherRef.current,
        undefined,
        {
          secretDrink: secretDrinkRef.current,
          unlockedRecipes: unlockedRecipesRef.current,
          mysteryStory: {
            role: 'mystery_day1_marsel',
            day1Choice: nextMystery.day1Choice,
          },
        }
      );
      orderRef.current = mysteryOrder;
      servedOrderIdRef.current = null;
      setOrder(mysteryOrder);
      setSpeechText(
        buildOrderGreeting(
          mysteryOrder,
          getOrderDrinkName(mysteryOrder),
          weatherRef.current,
          {
            day1Choice: nextMystery.day1Choice,
            day2Choice: nextMystery.day2Choice,
          }
        )
      );
    }
  };

  const handleSelectMysteryDay1Choice = (choice: MysteryDay1ChoiceId) => {
    sound.playPop();
    canAutoSaveRef.current = true;
    const nextMystery = recordMysteryDay1Choice(
      recipeMysteryRef.current,
      choice
    );
    recipeMysteryRef.current = nextMystery;
    setSaveState((prev) => ({
      ...prev,
      recipeMystery: recordMysteryDay1Choice(prev.recipeMystery, choice),
    }));

    const updatedOrder: Order = {
      ...orderRef.current,
      drinkId:
        choice === 'spiced_cozy' ? 'cappuccino_cinnamon' : 'cocoa_marshmallow',
    };
    orderRef.current = updatedOrder;
    setOrder(updatedOrder);
    setSpeechText(
      buildOrderGreeting(
        updatedOrder,
        getOrderDrinkName(updatedOrder),
        weatherRef.current,
        {
          day1Choice: choice,
          day2Choice: nextMystery.day2Choice,
        }
      )
    );
  };

  const handleSelectMysteryDay2Choice = (choice: MysteryDay2ChoiceId) => {
    sound.playPop();
    canAutoSaveRef.current = true;
    const nextMystery = recordMysteryDay2Choice(
      recipeMysteryRef.current,
      choice
    );
    recipeMysteryRef.current = nextMystery;
    setSaveState((prev) => ({
      ...prev,
      recipeMystery: recordMysteryDay2Choice(prev.recipeMystery, choice),
    }));

    setSpeechText(
      buildOrderGreeting(
        orderRef.current,
        getOrderDrinkName(orderRef.current),
        weatherRef.current,
        {
          day1Choice: nextMystery.day1Choice,
          day2Choice: choice,
        }
      )
    );
  };

  const handleToggleMysterySouvenir = () => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      recipeMystery: {
        ...prev.recipeMystery,
        showCounterSouvenir: !prev.recipeMystery.showCounterSouvenir,
      },
    }));
    sound.playPop();
  };

  // --- Chapter 3: «Зоряна ніч Лисички Луни» Handlers (StrictMode-pure) ---
  const handleStartStarlightChapter = () => {
    const nextStarlight = startStarlightChapter(saveState.lunaStarlight);
    canAutoSaveRef.current = true;
    lunaStarlightRef.current = nextStarlight;
    setSaveState((prev) => ({
      ...prev,
      lunaStarlight: startStarlightChapter(prev.lunaStarlight),
    }));
    setStarlightModalMode(null);
    setIsDiaryOpen(false);
    sound.playSecretSaved();

    showCelebration({
      icon: '🌟',
      title: 'Глава 3 почалася: Зоряна ніч!',
      subtitle: 'Лисичка Луна вже чекає біля стійки — запросімо всіх друзів на Зорепад!',
      tone: 'friend',
    });

    if (
      emotion === 'waiting' &&
      saveState.dayProgress.phase === 'open' &&
      !isDayTargetReached(saveState.dayProgress)
    ) {
      const starOrder = generateOrder(
        orderRef.current.id,
        weatherRef.current,
        undefined,
        {
          secretDrink: secretDrinkRef.current,
          unlockedRecipes: unlockedRecipesRef.current,
          starlightStory: { role: 'starlight_day1_luna' },
        }
      );
      orderRef.current = starOrder;
      servedOrderIdRef.current = null;
      setOrder(starOrder);
      setSpeechText(
        buildOrderGreeting(
          starOrder,
          getOrderDrinkName(starOrder),
          weatherRef.current,
          {
            starlightDay1Choice: nextStarlight.day1Choice,
            starlightDay2Choice: nextStarlight.day2Choice,
          }
        )
      );
    }
  };

  const handleSelectStarlightDay1Choice = (choice: StarlightDay1ChoiceId) => {
    sound.playPop();
    canAutoSaveRef.current = true;
    const nextStarlight = recordStarlightDay1Choice(
      lunaStarlightRef.current,
      choice
    );
    lunaStarlightRef.current = nextStarlight;
    setSaveState((prev) => ({
      ...prev,
      lunaStarlight: recordStarlightDay1Choice(prev.lunaStarlight, choice),
    }));
    setSpeechText(
      buildOrderGreeting(
        orderRef.current,
        getOrderDrinkName(orderRef.current),
        weatherRef.current,
        {
          starlightDay1Choice: choice,
          starlightDay2Choice: nextStarlight.day2Choice,
        }
      )
    );
  };

  const handleSelectStarlightDay2Choice = (choice: StarlightDay2ChoiceId) => {
    sound.playPop();
    canAutoSaveRef.current = true;
    const nextStarlight = recordStarlightDay2Choice(
      lunaStarlightRef.current,
      choice
    );
    lunaStarlightRef.current = nextStarlight;
    setSaveState((prev) => ({
      ...prev,
      lunaStarlight: recordStarlightDay2Choice(prev.lunaStarlight, choice),
    }));
    setSpeechText(
      buildOrderGreeting(
        orderRef.current,
        getOrderDrinkName(orderRef.current),
        weatherRef.current,
        {
          starlightDay1Choice: nextStarlight.day1Choice,
          starlightDay2Choice: choice,
        }
      )
    );
  };

  const handleToggleStarfall = () => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      lunaStarlight: {
        ...prev.lunaStarlight,
        starfallEnabled: !prev.lunaStarlight.starfallEnabled,
      },
    }));
    sound.playPop();
  };

  const handleToggleTelescope = () => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      lunaStarlight: {
        ...prev.lunaStarlight,
        showTelescope: !prev.lunaStarlight.showTelescope,
      },
    }));
    sound.playPop();
  };

  // --- Chapter 4: «Дороги Котика-мандрівника» Handlers (StrictMode-pure) ---
  const handleSelectExpeditionRoute = (route: TravelerRouteId) => {
    const nextExpedition = startExpeditionChapter(
      saveState.travelerExpedition,
      route
    );
    canAutoSaveRef.current = true;
    travelerExpeditionRef.current = nextExpedition;
    setSaveState((prev) => ({
      ...prev,
      travelerExpedition: startExpeditionChapter(prev.travelerExpedition, route),
    }));
    setExpeditionModalMode(null);
    setIsDiaryOpen(false);
    sound.playSecretSaved();

    const routeMeta = TRAVELER_ROUTES[route];
    showCelebration({
      icon: routeMeta.icon,
      title: `Маршрут обрано: ${routeMeta.title}!`,
      subtitle:
        'Котик-мандрівник уже біля стійки — збери йому теплий пакунок у дорогу!',
      tone: 'traveler',
    });

    if (
      emotion === 'waiting' &&
      saveState.dayProgress.phase === 'open' &&
      !isDayTargetReached(saveState.dayProgress)
    ) {
      const expOrder = generateOrder(
        orderRef.current.id,
        weatherRef.current,
        undefined,
        {
          secretDrink: secretDrinkRef.current,
          unlockedRecipes: unlockedRecipesRef.current,
          expeditionStory: { role: 'expedition_day1_pack', route },
        }
      );
      orderRef.current = expOrder;
      servedOrderIdRef.current = null;
      setOrder(expOrder);
      setSpeechText(
        buildOrderGreeting(
          expOrder,
          getOrderDrinkName(expOrder),
          weatherRef.current,
          {
            expeditionDay2Choice: null,
            expeditionTravelWish: null,
          }
        )
      );
      sound.playTravelerBell();
    }
  };

  const handleSelectExpeditionDay2Choice = (
    choice: ExpeditionDay2ChoiceId
  ) => {
    sound.playPop();
    canAutoSaveRef.current = true;
    const nextExpedition = recordExpeditionDay2Choice(
      travelerExpeditionRef.current,
      choice
    );
    travelerExpeditionRef.current = nextExpedition;
    setSaveState((prev) => ({
      ...prev,
      travelerExpedition: recordExpeditionDay2Choice(
        prev.travelerExpedition,
        choice
      ),
    }));
    setSpeechText(
      buildOrderGreeting(
        orderRef.current,
        getOrderDrinkName(orderRef.current),
        weatherRef.current,
        {
          expeditionDay2Choice: choice,
          expeditionTravelWish: nextExpedition.travelWishText,
        }
      )
    );
  };

  const handleToggleCompass = () => {
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      travelerExpedition: {
        ...prev.travelerExpedition,
        showCompass: !prev.travelerExpedition.showCompass,
      },
    }));
    sound.playPop();
  };

  const handleImportSave = (imported: CafeSaveState) => {
    canAutoSaveRef.current = true;
    setStorageWarning(null);
    setIsDiaryOpen(false);
    setBirthdayModalMode(null);
    setMysteryModalMode(null);
    setStarlightModalMode(null);
    setExpeditionModalMode(null);
    setExpeditionPostcardRoute(null);
    sound.setMuted(imported.muted);
    voice.setMuted(imported.muted);
    voice.stop();
    kidsModeRef.current = imported.kidsMode;
    weatherRef.current = imported.weather;
    secretDrinkRef.current = imported.secretDrink;
    unlockedRecipesRef.current = imported.unlockedRecipes;
    dayProgressRef.current = imported.dayProgress;
    puhBirthdayRef.current = imported.puhBirthday;
    recipeMysteryRef.current = imported.recipeMystery;
    lunaStarlightRef.current = imported.lunaStarlight;
    travelerExpeditionRef.current = imported.travelerExpedition;
    livingFriendshipRef.current = imported.livingFriendship;
    customFriendRef.current = imported.customFriend;
    setSaveState(imported);
    saveCafeProgress(imported);

    const freshOrder = generateOrder(
      imported.servedCount + 1,
      imported.weather,
      undefined,
      {
        secretDrink: imported.secretDrink,
        unlockedRecipes: imported.unlockedRecipes,
        birthdayStory: buildBirthdayOrderOpt(
          imported.puhBirthday,
          imported.dayProgress
        ),
        mysteryStory: buildMysteryOrderOpt(
          imported.recipeMystery,
          imported.dayProgress
        ),
        starlightStory: buildStarlightOrderOpt(
          imported.lunaStarlight,
          imported.dayProgress
        ),
        expeditionStory: buildExpeditionOrderOpt(
          imported.travelerExpedition,
          imported.dayProgress
        ),
        goldenCocoaUnlocked: isGoldenCocoaUnlocked(imported.recipeMystery),
        starlightCocktailUnlocked: isStarlightCocktailUnlocked(
          imported.lunaStarlight
        ),
        travelerMochaUnlocked: isTravelerMochaUnlocked(
          imported.travelerExpedition
        ),
        livingFriendship: imported.livingFriendship,
      }
    );
    orderRef.current = freshOrder;
    servedOrderIdRef.current = null;
    setOrder(freshOrder);
    setEmotion('waiting');
    setLastReward(null);
    setTrayDrink(null);
    setTrayPastry(null);
    setSpeechText(
      buildOrderGreeting(
        freshOrder,
        getOrderDrinkName(freshOrder),
        imported.weather,
        {
          day1Choice: imported.recipeMystery.day1Choice,
          day2Choice: imported.recipeMystery.day2Choice,
          starlightDay1Choice: imported.lunaStarlight.day1Choice,
          starlightDay2Choice: imported.lunaStarlight.day2Choice,
          expeditionDay2Choice: imported.travelerExpedition.day2Choice,
          expeditionTravelWish: imported.travelerExpedition.travelWishText,
        }
      )
    );
  };

  const handleResetSave = () => {
    handleImportSave({
      ...DEFAULT_SAVE_STATE,
      equippedAccessories: { ...DEFAULT_SAVE_STATE.equippedAccessories },
      friendship: {},
      dayProgress: createFreshDayProgress(1, 'open'),
      dayHistory: [],
      puhBirthday: createInitialBirthdayStoryState(),
      recipeMystery: createInitialRecipeMysteryState(),
      lunaStarlight: createInitialStarlightStoryState(),
      travelerExpedition: createInitialExpeditionStoryState(),
      livingFriendship: createInitialLivingFriendshipState(),
      readLetterIds: [],
      wallArt: { ...DEFAULT_WALL_ART },
      marzipanCare: { ...DEFAULT_MARZIPAN_CARE },
      cafeArea: 'hall',
      windowsillGarden: createInitialGardenState(),
      customFriend: null,
    });
  };

  // --- Phase 3: Shop & Marzipan Wardrobe Handlers (StrictMode-pure) ---
  const handleBuyAccessory = (id: MarzipanAccessoryId, price: number) => {
    const itemMeta = MARZIPAN_WARDROBE.find((w) => w.id === id);
    if (
      !itemMeta ||
      saveState.ownedAccessories.includes(id) ||
      saveState.coins < price
    ) {
      return;
    }
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (prev.ownedAccessories.includes(id) || prev.coins < price) return prev;
      const nextEquipped = { ...prev.equippedAccessories };
      if (itemMeta.slot === 'head') {
        nextEquipped.head = id as CafeSaveState['equippedAccessories']['head'];
      } else if (itemMeta.slot === 'eyes') {
        nextEquipped.eyes = id as CafeSaveState['equippedAccessories']['eyes'];
      } else {
        nextEquipped.neck = id as CafeSaveState['equippedAccessories']['neck'];
      }
      return {
        ...prev,
        coins: prev.coins - price,
        ownedAccessories: [...prev.ownedAccessories, id],
        equippedAccessories: nextEquipped,
      };
    });
    sound.playShopBuy();
  };

  const handleToggleEquipAccessory = (id: MarzipanAccessoryId) => {
    const itemMeta = MARZIPAN_WARDROBE.find((w) => w.id === id);
    if (!itemMeta || !saveState.ownedAccessories.includes(id)) return;
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (!prev.ownedAccessories.includes(id)) return prev;
      const nextEquipped = { ...prev.equippedAccessories };
      if (itemMeta.slot === 'head') {
        nextEquipped.head =
          nextEquipped.head === id
            ? null
            : (id as CafeSaveState['equippedAccessories']['head']);
      } else if (itemMeta.slot === 'eyes') {
        nextEquipped.eyes =
          nextEquipped.eyes === id
            ? null
            : (id as CafeSaveState['equippedAccessories']['eyes']);
      } else {
        nextEquipped.neck =
          nextEquipped.neck === id
            ? null
            : (id as CafeSaveState['equippedAccessories']['neck']);
      }
      return { ...prev, equippedAccessories: nextEquipped };
    });
    sound.playPop();
  };

  const handleClearAllAccessories = () => {
    if (
      !saveState.equippedAccessories.head &&
      !saveState.equippedAccessories.eyes &&
      !saveState.equippedAccessories.neck
    ) {
      return;
    }
    canAutoSaveRef.current = true;
    setSaveState((prev) => ({
      ...prev,
      equippedAccessories: { head: null, eyes: null, neck: null },
    }));
    sound.playPop();
  };

  const handleBuyDecor = (id: CafeDecorId, price: number) => {
    if (saveState.ownedDecor.includes(id) || saveState.coins < price) return;
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (prev.ownedDecor.includes(id) || prev.coins < price) return prev;
      return {
        ...prev,
        coins: prev.coins - price,
        ownedDecor: [...prev.ownedDecor, id],
        enabledDecor: [...prev.enabledDecor, id],
        musicBoxPlaying: id === 'music_box' ? true : prev.musicBoxPlaying,
      };
    });
    sound.playShopBuy();
  };

  const handleToggleDecor = (id: CafeDecorId) => {
    if (!saveState.ownedDecor.includes(id)) return;
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (!prev.ownedDecor.includes(id)) return prev;
      const isCurrentlyOn = prev.enabledDecor.includes(id);
      const nextEnabled = isCurrentlyOn
        ? prev.enabledDecor.filter((d) => d !== id)
        : [...prev.enabledDecor, id];
      return {
        ...prev,
        enabledDecor: nextEnabled,
        musicBoxPlaying:
          id === 'music_box' ? !isCurrentlyOn : prev.musicBoxPlaying,
      };
    });
    sound.playPop();
  };

  const handleToggleMusicBox = () => {
    if (!saveState.enabledDecor.includes('music_box')) return;
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (!prev.enabledDecor.includes('music_box')) return prev;
      return { ...prev, musicBoxPlaying: !prev.musicBoxPlaying };
    });
    sound.playPop();
  };

  const handleBuyRecipe = (id: UnlockableRecipeId, price: number) => {
    if (saveState.unlockedRecipes.includes(id) || saveState.coins < price) {
      return;
    }
    const nextUnlocked = [...saveState.unlockedRecipes, id];
    unlockedRecipesRef.current = nextUnlocked;
    forceNextRecipeRef.current = id;
    canAutoSaveRef.current = true;
    setSaveState((prev) => {
      if (prev.unlockedRecipes.includes(id) || prev.coins < price) return prev;
      return {
        ...prev,
        coins: prev.coins - price,
        unlockedRecipes: [...prev.unlockedRecipes, id],
      };
    });
    sound.playSecretSaved();
    showCelebration({
      icon: id === 'matcha_latte' ? '🍵' : '🥕',
      title:
        id === 'matcha_latte'
          ? 'Відкрито «Матча-Лате»!'
          : 'Відкрито «Морквяний кекс»!',
      subtitle:
        id === 'matcha_latte'
          ? 'Матча вже у 8-му слоті гарячих напоїв та Книзі рецептів!'
          : 'Морквяний кекс уже на вітрині випічки та в Книзі рецептів!',
      tone: 'recipe',
    });
  };

  // --- Station 1: Hot Drinks & Latte Art ---
  const handleAddHotIngredient = (id: HotIngredientId) => {
    const meta = HOT_INGREDIENTS.find((i) => i.id === id);
    const max = meta?.maxCount ?? 1;
    const willAdd = (hotIngredients[id] ?? 0) < max;
    setHotIngredients((prev) => {
      const current = prev[id] ?? 0;
      if (current >= max) return prev;
      return { ...prev, [id]: current + 1 };
    });
    if (id === 'warmMilk' || id === 'foam') {
      sound.playMilkSteam();
    } else if (id === 'cinnamon' || id === 'marshmallow' || id === 'matcha') {
      sound.playPop();
    } else {
      sound.playPour();
    }
    if (willAdd && kidsModeRef.current) {
      voice.playClip(getHotIngredientClip(id));
    }
  };

  const handleSetWarmMilkCount = (count: number) => {
    const clamped = Math.max(0, Math.min(2, Math.round(count)));
    setHotIngredients((prev) => {
      if ((prev.warmMilk ?? 0) === clamped) return prev;
      if (clamped <= 0) {
        const next = { ...prev };
        delete next.warmMilk;
        return next;
      }
      return { ...prev, warmMilk: clamped };
    });
  };

  const handleRemoveHotIngredient = (id: HotIngredientId) => {
    const current = hotIngredients[id] ?? 0;
    const next = { ...hotIngredients };
    if (current <= 1) {
      delete next[id];
    } else {
      next[id] = current - 1;
    }
    setHotIngredients(next);
    if (!canDoLatteArt(next)) {
      setHotLatteArtUrl(undefined);
    }
    sound.playPop();
  };

  const handleClearHot = () => {
    setHotIngredients({});
    setHotLatteArtUrl(undefined);
    sound.playPop();
  };

  const handlePutHotOnTray = () => {
    if (!hasHotIngredients(hotIngredients)) return;
    const builtDrink: PreparedDrink = {
      category: 'hot',
      ingredients: { ...hotIngredients },
      latteArtDataUrl: hotLatteArtUrl,
    };

    if (order.serviceMode === 'takeaway' && !order.isTravelerGuest) {
      sound.playPop();
      setPendingTakeawayDrink(builtDrink);
      setPendingTakeawaySource('hot');
      return;
    }

    setTrayDrink(builtDrink);
    setHotIngredients({});
    setHotLatteArtUrl(undefined);
    if (emotion !== 'happy') setEmotion('waiting');
    sound.playTrayPlace();
    if (kidsModeRef.current) {
      voice.playClip('act_tray');
    }

    if (order.isCombo && !order.isTravelerGuest && !trayPastry) {
      setActiveTab('pastry');
    } else {
      setIsWorkbenchOpen(false);
    }
  };

  // --- Station 2: Cold Drinks & Blender ---
  const handleAddCocktailIngredient = (id: TallGlassIngredientId) => {
    if (isBlending) return;
    setColdGlassMode('cocktail');
    setWhippedCream(false);
    setCocktailIngredients((prev) => ({ ...prev, [id]: 1 }));
    if (id === 'ice') {
      sound.playIce();
    } else if (id === 'mint' || id === 'lemon') {
      sound.playPop();
    } else {
      sound.playPour();
    }
    if (kidsModeRef.current) {
      voice.playClip(getTallIngredientClip(id));
    }
  };

  const handleRemoveCocktailIngredient = (id: TallGlassIngredientId) => {
    const next = { ...cocktailIngredients };
    delete next[id];
    setCocktailIngredients(next);
    if (!hasTallIngredients(next)) {
      setColdGlassMode('empty');
    }
    sound.playPop();
  };

  const handleAddBlenderIngredient = (id: BlenderIngredientId) => {
    if (isBlending) return;
    setBlenderIngredients((prev) => ({ ...prev, [id]: 1 }));
    if (id === 'iceCream') {
      sound.playPop();
    } else {
      sound.playPour();
    }
    if (kidsModeRef.current) {
      voice.playClip(getBlenderIngredientClip(id));
    }
  };

  const handleRemoveBlenderIngredient = (id: BlenderIngredientId) => {
    if (isBlending) return;
    setBlenderIngredients((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    sound.playPop();
  };

  const handleBlend = () => {
    if (!hasBlenderIngredients(blenderIngredients) || isBlending) return;
    const snapshot = { ...blenderIngredients };
    setIsBlending(true);
    sound.playBlender(1.5);
    if (kidsModeRef.current) {
      voice.playClip('act_blend');
    }

    if (blendTimerRef.current) window.clearTimeout(blendTimerRef.current);
    blendTimerRef.current = window.setTimeout(() => {
      setIsBlending(false);
      setCocktailIngredients({});
      setPouredMilkshakeIngredients(snapshot);
      setColdGlassMode('milkshake');
      setWhippedCream(false);
      setBlenderIngredients({});
      sound.playPour();
    }, 1500);
  };

  const handleToggleWhippedCream = () => {
    if (coldGlassMode !== 'milkshake' || isBlending) return;
    const willAdd = !whippedCream;
    setWhippedCream((prev) => !prev);
    sound.playPop();
    if (willAdd && kidsModeRef.current) {
      voice.playClip('ing_whippedCream');
    }
  };

  const handleClearCold = () => {
    if (isBlending) return;
    setColdGlassMode('empty');
    setCocktailIngredients({});
    setBlenderIngredients({});
    setPouredMilkshakeIngredients({});
    setWhippedCream(false);
    sound.playPop();
  };

  const handlePutColdOnTray = () => {
    if (isBlending) return;
    let builtDrink: PreparedDrink | null = null;

    if (coldGlassMode === 'cocktail' && hasTallIngredients(cocktailIngredients)) {
      builtDrink = {
        category: 'cocktail',
        ingredients: { ...cocktailIngredients },
      };
    } else if (coldGlassMode === 'milkshake') {
      builtDrink = {
        category: 'milkshake',
        blenderIngredients: { ...pouredMilkshakeIngredients },
        whippedCream,
      };
    }

    if (!builtDrink) return;

    if (order.serviceMode === 'takeaway' && !order.isTravelerGuest) {
      sound.playPop();
      setPendingTakeawayDrink(builtDrink);
      setPendingTakeawaySource('cold');
      return;
    }

    setTrayDrink(builtDrink);
    setCocktailIngredients({});
    setPouredMilkshakeIngredients({});
    setWhippedCream(false);
    setColdGlassMode('empty');
    if (emotion !== 'happy') setEmotion('waiting');
    sound.playTrayPlace();
    if (kidsModeRef.current) {
      voice.playClip('act_tray');
    }

    if (order.isCombo && !order.isTravelerGuest && !trayPastry) {
      setActiveTab('pastry');
    } else {
      setIsWorkbenchOpen(false);
    }
  };

  // Complete «Із собою» sticker cup decoration
  const handleConfirmTakeaway = (decoration: TakeawayDecoration) => {
    if (!pendingTakeawayDrink) return;
    setTrayDrink({
      ...pendingTakeawayDrink,
      takeaway: decoration,
    });
    if (pendingTakeawaySource === 'hot') {
      setHotIngredients({});
      setHotLatteArtUrl(undefined);
    } else if (pendingTakeawaySource === 'cold') {
      setCocktailIngredients({});
      setPouredMilkshakeIngredients({});
      setWhippedCream(false);
      setColdGlassMode('empty');
    }
    setPendingTakeawayDrink(null);
    setPendingTakeawaySource(null);
    if (emotion !== 'happy') setEmotion('waiting');

    if (order.isCombo && !order.isTravelerGuest && !trayPastry) {
      setActiveTab('pastry');
    } else {
      setIsWorkbenchOpen(false);
    }
  };

  // --- Station 3: Pastries ---
  const handleSelectPastryBase = (type: PreparedPastry['type']) => {
    if (isOvenWarming) return;
    sound.playPop();
    if (kidsModeRef.current) {
      voice.playClip(`base_${type}`);
    }
    if (type === 'croissant') {
      setSelectedPastry({ type: 'croissant', warmed: false });
    } else if (type === 'cookie') {
      setSelectedPastry({ type: 'cookie' });
    } else if (type === 'carrot_cake') {
      setSelectedPastry({ type: 'carrot_cake' });
    } else if (type === 'waffle') {
      setSelectedPastry({ type: 'waffle', topping: 'honey' });
    } else if (type === 'pizza') {
      setSelectedPastry({ type: 'pizza', toppings: [], baked: false });
    } else {
      setSelectedPastry({ type: 'donut', glaze: 'none', sprinkles: false });
    }
  };

  const handleSetWaffleTopping = (topping: WaffleTopping) => {
    if (isOvenWarming || selectedPastry?.type !== 'waffle') return;
    setSelectedPastry({ type: 'waffle', topping });
    sound.playPop();
    if (kidsModeRef.current) {
      voice.playClip(`waffle_${topping}`);
    }
  };

  const handleTogglePizzaTopping = (topping: PizzaToppingId) => {
    if (isOvenWarming) return;
    const willAdd =
      selectedPastry?.type === 'pizza' &&
      !selectedPastry.toppings.includes(topping);
    setSelectedPastry((prev) => {
      if (prev?.type !== 'pizza') return prev;
      const hasTopping = prev.toppings.includes(topping);
      const nextToppings = hasTopping
        ? prev.toppings.filter((t) => t !== topping)
        : [...prev.toppings, topping];
      return {
        type: 'pizza',
        toppings: nextToppings,
        baked: false,
      };
    });
    sound.playPop();
    if (willAdd && kidsModeRef.current) {
      voice.playClip(`pizza_${topping}`);
    }
  };

  const handleBakePizza = () => {
    if (
      isOvenWarming ||
      selectedPastry?.type !== 'pizza' ||
      selectedPastry.baked
    ) {
      return;
    }

    setIsOvenWarming(true);
    setOvenProgress(8);
    sound.playOvenWarm(1.95);
    if (kidsModeRef.current) {
      voice.playClip('act_bake');
    }

    const startTime = Date.now();
    if (ovenIntervalRef.current) window.clearInterval(ovenIntervalRef.current);
    ovenIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      setOvenProgress(Math.min(100, Math.round((elapsed / 2000) * 100)));
    }, 80);

    if (ovenTimerRef.current) window.clearTimeout(ovenTimerRef.current);
    ovenTimerRef.current = window.setTimeout(() => {
      if (ovenIntervalRef.current) {
        window.clearInterval(ovenIntervalRef.current);
        ovenIntervalRef.current = null;
      }
      setIsOvenWarming(false);
      setOvenProgress(100);
      setSelectedPastry((prev) =>
        prev?.type === 'pizza' ? { ...prev, baked: true } : prev
      );
      sound.playOvenDing();
    }, 2000);
  };

  const handleWarmCroissant = () => {
    if (
      isOvenWarming ||
      selectedPastry?.type !== 'croissant' ||
      selectedPastry.warmed
    ) {
      return;
    }

    setIsOvenWarming(true);
    setOvenProgress(8);
    sound.playOvenWarm(1.95);
    if (kidsModeRef.current) {
      voice.playClip('act_warm');
    }

    const startTime = Date.now();
    if (ovenIntervalRef.current) window.clearInterval(ovenIntervalRef.current);
    ovenIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      setOvenProgress(Math.min(100, Math.round((elapsed / 2000) * 100)));
    }, 80);

    if (ovenTimerRef.current) window.clearTimeout(ovenTimerRef.current);
    ovenTimerRef.current = window.setTimeout(() => {
      if (ovenIntervalRef.current) {
        window.clearInterval(ovenIntervalRef.current);
        ovenIntervalRef.current = null;
      }
      setIsOvenWarming(false);
      setOvenProgress(100);
      setSelectedPastry({ type: 'croissant', warmed: true });
      sound.playOvenDing();
    }, 2000);
  };

  const handleSetDonutGlaze = (glaze: DonutGlaze) => {
    if (selectedPastry?.type !== 'donut') return;
    setSelectedPastry({ ...selectedPastry, glaze });
    sound.playPop();
    const glazeClip = getDonutGlazeClip(glaze);
    if (kidsModeRef.current && glazeClip) {
      voice.playClip(glazeClip);
    }
  };

  const handleToggleDonutSprinkles = () => {
    if (selectedPastry?.type !== 'donut') return;
    const willAdd = !selectedPastry.sprinkles;
    setSelectedPastry({
      ...selectedPastry,
      sprinkles: willAdd,
    });
    sound.playPop();
    if (willAdd && kidsModeRef.current) {
      voice.playClip('glaze_sprinkles');
    }
  };

  const handleClearPastry = () => {
    if (isOvenWarming) return;
    setSelectedPastry(null);
    sound.playPop();
  };

  const handlePutPastryOnTray = () => {
    if (!selectedPastry || isOvenWarming) return;
    setTrayPastry({ ...selectedPastry });
    setSelectedPastry(null);
    if (emotion !== 'happy') setEmotion('waiting');
    sound.playTrayPlace();
    if (kidsModeRef.current) {
      voice.playClip('act_tray');
    }

    if (!order.isTravelerGuest && !trayDrink) {
      setActiveTab(getOrderDrinkTab(order));
    } else {
      setIsWorkbenchOpen(false);
    }
  };

  // --- Serve Order (Atomic single-reward guard + StrictMode-pure) ---
  const handleServe = () => {
    if (emotion === 'happy' || servedOrderIdRef.current === order.id) return;

    const result = validateOrder(order, trayDrink, trayPastry);
    if (!result.ok) {
      setEmotion(result.isPuhCoffeeReject ? 'no_coffee' : 'surprised');
      setSpeechText(result.feedback);
      sound.playGentleOops();
      if (kidsModeRef.current) {
        voice.speakValidationError(
          result.feedback,
          result.isPuhCoffeeReject,
          order.guestId
        );
      }
      return;
    }

    servedOrderIdRef.current = order.id;
    setIsWorkbenchOpen(false);
    canAutoSaveRef.current = true;
    const nextServedCount = saveState.servedCount + 1;
    const nextWeather =
      nextServedCount % 4 === 0
        ? getNextWeather(saveState.weather)
        : saveState.weather;
    weatherRef.current = nextWeather;

    // Special Kindness Reward for «Котик-мандрівник»!
    if (order.isTravelerGuest) {
      const nextStickerId = RARE_STICKER_ORDER.find(
        (sid) => !saveState.unlockedRareStickers.includes(sid)
      );
      const stickerMeta = nextStickerId
        ? RARE_STICKER_CATALOG.find((s) => s.id === nextStickerId)
        : null;
      const riverCoins = nextStickerId ? 0 : 20;

      setEmotion('happy');
      setLastReward(riverCoins > 0 ? riverCoins : null);
      setSpeechText(
        buildOrderPraise(order, {
          hasLatteArt: false,
          hasTakeawayDecor: false,
          isSecretDrink: false,
          travelerGiftLabel: stickerMeta
            ? `${stickerMeta.emoji} ${stickerMeta.label}`
            : undefined,
          travelerAllCollected: !nextStickerId,
        })
      );

      const travelerDayPayload = {
        guestId: 'mandrivnyk' as const,
        coinsEarned: riverCoins,
        hasLatteArt: false,
        hasTakeaway: false,
        isTraveler: true,
        becameBestFriend: false,
      };
      dayProgressRef.current = recordServedGuestInDay(
        dayProgressRef.current,
        travelerDayPayload
      );

      setSaveState((prev) => {
        const nextRare =
          nextStickerId && !prev.unlockedRareStickers.includes(nextStickerId)
            ? [...prev.unlockedRareStickers, nextStickerId]
            : prev.unlockedRareStickers;

        return {
          ...prev,
          coins: prev.coins + riverCoins,
          servedCount: prev.servedCount + 1,
          weather: nextWeather,
          unlockedRareStickers: nextRare,
          travelerVisits: prev.travelerVisits + 1,
          friendship: {
            ...prev.friendship,
            mandrivnyk: (prev.friendship.mandrivnyk ?? 0) + 1,
          },
          dayProgress: recordServedGuestInDay(
            prev.dayProgress,
            travelerDayPayload
          ),
        };
      });

      sound.playBestFriendFanfare();
      if (kidsModeRef.current) {
        voice.speakPraise('mandrivnyk');
      }
      if (stickerMeta) {
        showCelebration({
          icon: stickerMeta.emoji,
          title: `Новий рідкісний стікер: ${stickerMeta.label}!`,
          subtitle:
            stickerMeta.id === 'pinecone'
              ? 'Додано в «Із собою» із золотою рамкою та на стійку кав’ярні!'
              : 'Додано в декор стаканчиків «Із собою» із золотою рамкою!',
          tone: 'traveler',
        });
      } else {
        showCelebration({
          icon: '💌',
          title: 'Тепла листівка від Котика-мандрівника!',
          subtitle: 'Усі 5 сувенірів зібрано • Подарунок +20 🐟 біля річки!',
          tone: 'traveler',
        });
      }
      return;
    }

    // Regular Guests (Secret Drink, Golden Cocoa, Starlight Cocktail, Traveler Mocha, Combo, Latte Art, Take-away & Best Friend +5 🐟 tips)
    const isSecretDrink = order.drinkId === 'secret_daily';
    const isGoldenCocoa = order.drinkId === 'golden_cocoa';
    const isStarlightCocktail = order.drinkId === 'starlight_cocktail';
    const isTravelerMocha = order.drinkId === 'traveler_mocha';
    const hasLatteArt = Boolean(
      trayDrink?.category === 'hot' && trayDrink.latteArtDataUrl
    );
    const hasTakeawayDecor = Boolean(
      order.serviceMode === 'takeaway' && trayDrink?.takeaway
    );
    const alreadyBestFriend = isBestFriend(saveState.friendship, order.guestId);
    const prevFriendScore = saveState.friendship[order.guestId] ?? 0;
    const nextFriendScore = prevFriendScore + 1;
    const justBecameBestFriend =
      prevFriendScore < BEST_FRIEND_THRESHOLD &&
      nextFriendScore >= BEST_FRIEND_THRESHOLD;

    let reward =
      isSecretDrink || isGoldenCocoa || isStarlightCocktail || isTravelerMocha
        ? 25
        : 15;
    if (order.isCombo) reward += isPizzaRecipeId(order.pastryId) ? 20 : 15;
    if (hasLatteArt) reward += order.wantsLatteArt ? 5 : 3;
    if (hasTakeawayDecor) reward += 5;
    if (alreadyBestFriend) reward += 5;
    if (order.guestId === 'sisters') reward += 10;
    if (order.friendGiftRole === 'receive') reward += FRIEND_GIFT_BONUS_COINS;
    if (order.isMoodRiddle) reward += MOOD_RIDDLE_BONUS_COINS;

    const mysteryResult = order.mysteryRole
      ? markMysteryStepServed(recipeMysteryRef.current, order.mysteryRole)
      : null;
    const starlightResult = order.starlightRole
      ? markStarlightStepServed(lunaStarlightRef.current, order.starlightRole)
      : null;
    const expeditionResult = order.expeditionRole
      ? markExpeditionStepServed(
          travelerExpeditionRef.current,
          order.expeditionRole,
          trayDrink?.takeaway?.wishText
        )
      : null;
    const totalReward =
      reward +
      (mysteryResult?.finaleBonusCoins ?? 0) +
      (starlightResult?.finaleBonusCoins ?? 0) +
      (expeditionResult?.finaleBonusCoins ?? 0);

    // Update Living Friendship state atomically via ref so next guest immediately sees pendingGift!
    let nextLivingFriendship = livingFriendshipRef.current;
    let receivedMomentFirstTime = false;
    if (order.friendGiftRole === 'send' && order.friendGiftMomentId) {
      nextLivingFriendship = recordSentFriendGift(
        nextLivingFriendship,
        order.friendGiftMomentId,
        trayDrink?.takeaway?.wishText
      );
    } else if (order.friendGiftRole === 'receive' && order.friendGiftMomentId) {
      const done = completeReceivedFriendGift(
        nextLivingFriendship,
        order.friendGiftMomentId
      );
      nextLivingFriendship = done.nextState;
      receivedMomentFirstTime = done.isFirstTimeMoment;
    } else if (order.isMoodRiddle) {
      nextLivingFriendship = recordSolvedMoodRiddle(nextLivingFriendship);
    }
    livingFriendshipRef.current = nextLivingFriendship;

    setEmotion('happy');
    const praiseLine = buildOrderPraise(order, {
      hasLatteArt,
      hasTakeawayDecor,
      wishText: trayDrink?.takeaway?.wishText,
      isSecretDrink,
      isBestFriendBonus: alreadyBestFriend,
      mysteryDay2Choice: recipeMysteryRef.current.day2Choice,
      starlightDay2Choice: lunaStarlightRef.current.day2Choice,
      recentLines: varietyMemoryRef.current.recentDialogueLines,
    });
    varietyMemoryRef.current = {
      ...varietyMemoryRef.current,
      recentDialogueLines: [
        ...varietyMemoryRef.current.recentDialogueLines,
        praiseLine,
      ].slice(-14),
    };
    setSpeechText(praiseLine);
    setLastReward(totalReward);

    const regularDayPayload = {
      guestId: order.guestId,
      coinsEarned: totalReward,
      hasLatteArt,
      hasTakeaway: hasTakeawayDecor,
      isTraveler: false,
      becameBestFriend: justBecameBestFriend,
    };
    dayProgressRef.current = recordServedGuestInDay(
      dayProgressRef.current,
      regularDayPayload
    );
    if (order.birthdayStoryRole) {
      puhBirthdayRef.current = markBirthdayStoryOrderServed(
        puhBirthdayRef.current
      );
    }
    if (mysteryResult) {
      recipeMysteryRef.current = mysteryResult.nextStory;
    }
    if (starlightResult) {
      lunaStarlightRef.current = starlightResult.nextStory;
    }
    if (expeditionResult) {
      travelerExpeditionRef.current = expeditionResult.nextStory;
    }

    setSaveState((prev) => {
      const nextMysteryRes = order.mysteryRole
        ? markMysteryStepServed(prev.recipeMystery, order.mysteryRole)
        : null;
      const nextStarlightRes = order.starlightRole
        ? markStarlightStepServed(prev.lunaStarlight, order.starlightRole)
        : null;
      const nextExpeditionRes = order.expeditionRole
        ? markExpeditionStepServed(
            prev.travelerExpedition,
            order.expeditionRole,
            trayDrink?.takeaway?.wishText
          )
        : null;
      let prevLiving = prev.livingFriendship;
      if (order.friendGiftRole === 'send' && order.friendGiftMomentId) {
        prevLiving = recordSentFriendGift(
          prevLiving,
          order.friendGiftMomentId,
          trayDrink?.takeaway?.wishText
        );
      } else if (
        order.friendGiftRole === 'receive' &&
        order.friendGiftMomentId
      ) {
        prevLiving = completeReceivedFriendGift(
          prevLiving,
          order.friendGiftMomentId
        ).nextState;
      } else if (order.isMoodRiddle) {
        prevLiving = recordSolvedMoodRiddle(prevLiving);
      }
      const hasFreshCharge = prev.windowsillGarden.freshHarvestCharges > 0;
      let nextGarden = hasFreshCharge
        ? {
            ...prev.windowsillGarden,
            freshHarvestCharges: prev.windowsillGarden.freshHarvestCharges - 1,
          }
        : prev.windowsillGarden;
      if ((prev.servedCount + 1) % 2 === 0) {
        nextGarden = nurtureGardenOnServe(nextGarden);
      }
      return {
        ...prev,
        coins:
          prev.coins +
          reward +
          (hasFreshCharge ? FRESH_HARVEST_SERVE_BONUS : 0) +
          (nextMysteryRes?.finaleBonusCoins ?? 0) +
          (nextStarlightRes?.finaleBonusCoins ?? 0) +
          (nextExpeditionRes?.finaleBonusCoins ?? 0),
        servedCount: prev.servedCount + 1,
        weather: nextWeather,
        friendship: {
          ...prev.friendship,
          [order.guestId]: (prev.friendship[order.guestId] ?? 0) + 1,
        },
        dayProgress: recordServedGuestInDay(prev.dayProgress, regularDayPayload),
        puhBirthday: order.birthdayStoryRole
          ? markBirthdayStoryOrderServed(prev.puhBirthday)
          : prev.puhBirthday,
        recipeMystery: nextMysteryRes
          ? nextMysteryRes.nextStory
          : prev.recipeMystery,
        lunaStarlight: nextStarlightRes
          ? nextStarlightRes.nextStory
          : prev.lunaStarlight,
        travelerExpedition: nextExpeditionRes
          ? nextExpeditionRes.nextStory
          : prev.travelerExpedition,
        livingFriendship: prevLiving,
        windowsillGarden: nextGarden,
      };
    });

    if (expeditionResult?.justCompletedExpedition && order.expeditionRoute) {
      const rm = TRAVELER_ROUTES[order.expeditionRoute];
      sound.playBestFriendFanfare();
      showCelebration({
        icon: rm.icon,
        title: `Експедиція завершена: ${rm.shortTitle}!`,
        subtitle: `«Мокко мандрівника», латунний компас і листівка (+${EXPEDITION_FINALE_BONUS_COINS} 🐟)!`,
        tone: 'traveler',
      });
    } else if (starlightResult?.justCompletedStarlight) {
      sound.playBestFriendFanfare();
      showCelebration({
        icon: '🌟',
        title: 'Зоряна ніч Луни відбулася!',
        subtitle: `«Зоряний коктейль», телескоп і Зорепад у вікні (+${STARLIGHT_FINALE_BONUS_COINS} 🐟)!`,
        tone: 'friend',
      });
    } else if (mysteryResult?.justSolvedMystery) {
      sound.playBestFriendFanfare();
      showCelebration({
        icon: '⭐',
        title: 'Таємницю розкрито: Золоте какао!',
        subtitle: `Легендарний рецепт у книзі + Золота книга на стійці (+${MYSTERY_FINALE_BONUS_COINS} 🐟)!`,
        tone: 'recipe',
      });
    } else if (justBecameBestFriend) {
      const guest = GUESTS[order.guestId];
      setHasNewBestFriend(true);
      sound.playBestFriendFanfare();
      showCelebration({
        icon: '💖',
        title: `Новий найкращий друг: ${guest.name}!`,
        subtitle: `Подарунок ${guest.souvenirEmoji} «${guest.souvenirName}» на поличці + назавжди +5 🐟 чайових!`,
        tone: 'friend',
      });
    } else if (order.friendGiftRole === 'receive' && order.friendGiftMomentId) {
      const momentMeta = FRIENDSHIP_MOMENTS[order.friendGiftMomentId];
      sound.playBestFriendFanfare();
      showCelebration({
        icon: momentMeta.emoji,
        title: `Тепла дружба: ${momentMeta.title}!`,
        subtitle: receivedMomentFirstTime
          ? 'Новий момент збережено в Альбомі дружби +10 🐟!'
          : 'Друзі в захваті від твоєї доброти • +10 🐟!',
        tone: 'friend',
      });
    } else if (order.isMoodRiddle) {
      sound.playSuccess();
      showCelebration({
        icon: '🤔',
        title: 'Загадку настрою розгадано!',
        subtitle: 'Ти чудово розумієш друзів • бонус +10 🐟!',
        tone: 'recipe',
      });
    } else {
      sound.playSuccess();
    }
    if (kidsModeRef.current) {
      voice.speakPraise(order.guestId);
    }
  };

  const handleClearTray = () => {
    setTrayDrink(null);
    setTrayPastry(null);
    if (emotion !== 'happy') setEmotion('waiting');
    sound.playPop();
  };

  const bestFriendsCount = REGULAR_GUEST_IDS.filter(
    (id) => (saveState.friendship[id] ?? 0) >= BEST_FRIEND_THRESHOLD
  ).length;

  const unlockedLetters = getUnlockedLetters(
    lettersCatalog,
    saveState.dayProgress.dayNumber,
    saveState.servedCount
  );
  const unreadLettersCount = getUnreadLettersCount(
    unlockedLetters,
    saveState.readLetterIds
  );

  const suggestedTabs: StationTab[] = [];
  if (emotion !== 'happy') {
    if (order.isTravelerGuest) {
      suggestedTabs.push(
        order.travelerWishCategory === 'cold'
          ? 'cold'
          : order.travelerWishCategory === 'pastry'
            ? 'pastry'
            : 'hot'
      );
    } else {
      if (!trayDrink) suggestedTabs.push(getOrderDrinkTab(order));
      if (order.isCombo && !trayPastry) suggestedTabs.push('pastry');
    }
  }

  const hintsActive =
    hintsOverride && hintsOverride.orderId === order.id
      ? hintsOverride.enabled
      : saveState.kidsMode || saveState.servedCount < 2;

  const activeGuidedHint = hintsActive
    ? computeGuidedHint({
        order,
        emotion,
        isWorkbenchOpen,
        activeTab,
        trayDrink,
        trayPastry,
        hotIngredients,
        coldGlassMode,
        cocktailIngredients,
        blenderIngredients,
        whippedCream,
        selectedPastry,
      })
    : null;

  const ambientObservation =
    order.guestId !== 'mandrivnyk' &&
    order.guestId !== 'mariyka' &&
    order.guestId !== 'anyutka' &&
    order.guestId !== 'sisters' &&
    order.guestId !== 'custom_friend' &&
    !order.isHonoraryGuest &&
    !order.birthdayStoryRole &&
    !order.mysteryRole &&
    !order.starlightRole &&
    !order.expeditionRole &&
    !order.friendGiftRole &&
    !order.isMoodRiddle
      ? buildAmbientObservation({
          orderId: order.id,
          guestId: order.guestId,
          wallArt: saveState.wallArt,
          equippedAccessories: saveState.equippedAccessories,
          enabledDecor: saveState.enabledDecor,
          musicBoxPlaying: saveState.musicBoxPlaying,
          muted: saveState.muted,
          goldenBookVisible:
            saveState.recipeMystery.status === 'completed' &&
            saveState.recipeMystery.showCounterSouvenir,
          telescopeVisible:
            saveState.lunaStarlight.status === 'completed' &&
            saveState.lunaStarlight.showTelescope,
          compassVisible:
            saveState.travelerExpedition.completedRoutes.length > 0 &&
            saveState.travelerExpedition.showCompass,
        })
      : null;

  const starfallActive = isStarfallActiveInWindow(saveState.lunaStarlight);

  const handleToggleHints = () => {
    sound.playPop();
    const nextEnabled = !hintsActive;
    setHintsOverride({ orderId: order.id, enabled: nextEnabled });
    if (nextEnabled && kidsModeRef.current) {
      const hintNow = computeGuidedHint({
        order,
        emotion,
        isWorkbenchOpen,
        activeTab,
        trayDrink,
        trayPastry,
        hotIngredients,
        coldGlassMode,
        cocktailIngredients,
        blenderIngredients,
        whippedCream,
        selectedPastry,
      });
      if (hintNow) {
        voice.speakGuidedHint(hintNow);
      }
    }
  };

  const handleReplayVoice = () => {
    voice.speakOrder(order, speechText);
  };

  const handleSpeakGuidedHint = () => {
    if (activeGuidedHint) {
      voice.speakGuidedHint(activeGuidedHint);
    }
  };

  const handleSpeakClip = (clipId: VoiceClipId) => {
    voice.playClip(clipId);
  };

  const handleCloseHowToPlay = () => {
    sound.playPop();
    markIntroSeenFlag();
    setIsHowToPlayOpen(false);
  };

  const handleOpenStationTab = (tab: StationTab) => {
    sound.playPop();
    if (isWorkbenchOpen && activeTab === tab) {
      setIsWorkbenchOpen(false);
      return;
    }
    setActiveTab(tab);
    setIsWorkbenchOpen(true);
    if (kidsModeRef.current) {
      voice.playClip(`tab_${tab}`);
    }
  };

  const handleOpenStationFromOrder = (tab: StationTab) => {
    sound.playPop();
    setActiveTab(tab);
    setIsWorkbenchOpen(true);
    if (kidsModeRef.current) {
      voice.playClip(`tab_${tab}`);
    }
  };

  const marzipanPose = resolveMarzipanPose({
    isPurring: marzipanPurring,
    emotion,
    isGreetingGuest: marzipanWavingOrderId === order.id,
    justCaughtSunbeam: sunbeamJustCaught,
    isIdleSleep: marzipanIdleSleep,
    isDayComplete: isDayTargetReached(saveState.dayProgress),
  });

  const marzipanCounterBubble = getMarzipanCounterBubble({
    pose: marzipanPose,
    guestId: order.guestId,
    weather: saveState.weather,
    orderId: order.id,
    emotion,
    justCaughtSunbeam: sunbeamJustCaught,
    sunbeamCatches: saveState.marzipanCare.sunbeamCatches,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="cafe-outer-bg flex h-[100dvh] w-full justify-center overflow-hidden">
        <div
          className="watercolor-paper landscape-scroll-shell flex h-[100dvh] w-full max-w-[1440px] flex-col overflow-hidden xl:border-x-2 xl:border-[#C5A482] xl:shadow-[0_0_52px_rgba(82,52,30,0.22)]"
          style={{
            paddingTop: 'env(safe-area-inset-top)',
            paddingBottom: 'env(safe-area-inset-bottom)',
            paddingLeft: 'env(safe-area-inset-left)',
            paddingRight: 'env(safe-area-inset-right)',
          }}
        >
          {/* 1. Compact Single-Row Top Bar */}
          <TopBar
            coins={saveState.coins}
            servedCount={saveState.servedCount}
            weather={saveState.weather}
            muted={saveState.muted}
            secretDrink={saveState.secretDrink}
            bestFriendsCount={bestFriendsCount}
            hasNewBestFriend={hasNewBestFriend}
            onCycleWeather={handleCycleWeather}
            onToggleMute={handleToggleMute}
            onOpenRecipeBook={() => {
              sound.playPop();
              setIsRecipeBookOpen(true);
            }}
            onOpenSecretCreator={() => {
              sound.playPop();
              setIsSecretCreatorOpen(true);
            }}
            onOpenShop={() => {
              sound.playPop();
              setShopInitialTab('wardrobe');
              setIsShopOpen(true);
            }}
            onOpenFriendshipAlbum={() => {
              sound.playPop();
              setHasNewBestFriend(false);
              setIsFriendshipAlbumOpen(true);
            }}
          />

          {/* 2. Upper Scene: Cafe Hall, Decor, Souvenirs, Guest, Dressed Marzipan & Tray */}
          <CafeHallScene
            order={order}
            weather={saveState.weather}
            emotion={emotion}
            speechText={speechText}
            trayDrink={trayDrink}
            trayPastry={trayPastry}
            marzipanPurring={marzipanPurring}
            marzipanPose={marzipanPose}
            marzipanCounterBubble={marzipanCounterBubble}
            marzipanPetsCount={saveState.marzipanCare.petsCount}
            counterSunbeamAvailable={counterSunbeamAvailable}
            sunbeamJustCaught={sunbeamJustCaught}
            equippedAccessories={saveState.equippedAccessories}
            enabledDecor={saveState.enabledDecor}
            musicBoxPlaying={saveState.musicBoxPlaying}
            muted={saveState.muted}
            friendship={saveState.friendship}
            unlockedRareStickers={saveState.unlockedRareStickers}
            secretDrink={saveState.secretDrink}
            lastReward={lastReward}
            celebration={celebration}
            servedTodayCount={saveState.dayProgress.guestsServedToday.length}
            guestsTarget={saveState.dayProgress.guestsTarget}
            isLateAfternoon={isLateAfternoon(saveState.dayProgress)}
            isDayComplete={isDayTargetReached(saveState.dayProgress)}
            isWorkbenchOpen={isWorkbenchOpen}
            birthdayDecor={getActiveBirthdayDecor(saveState.puhBirthday)}
            puhBirthday={saveState.puhBirthday}
            recipeMystery={saveState.recipeMystery}
            lunaStarlight={saveState.lunaStarlight}
            travelerExpedition={saveState.travelerExpedition}
            starfallActive={starfallActive}
            ambientObservation={ambientObservation}
            unreadLettersCount={unreadLettersCount}
            canOfferMysteryInvite={
              saveState.servedCount >= 2 &&
              saveState.recipeMystery.status === 'not_started' &&
              saveState.puhBirthday.status !== 'active' &&
              saveState.lunaStarlight.status !== 'active' &&
              saveState.travelerExpedition.status !== 'active'
            }
            canOfferStarlightInvite={
              saveState.recipeMystery.status === 'completed' &&
              saveState.lunaStarlight.status === 'not_started' &&
              saveState.puhBirthday.status !== 'active' &&
              saveState.travelerExpedition.status !== 'active'
            }
            canOfferExpeditionInvite={
              saveState.lunaStarlight.status === 'completed' &&
              saveState.travelerExpedition.status === 'not_started' &&
              saveState.puhBirthday.status !== 'active' &&
              saveState.recipeMystery.status !== 'active'
            }
            wallArt={saveState.wallArt}
            cafeArea={saveState.cafeArea}
            gardenRipeCount={countRipeGardenPlants(saveState.windowsillGarden)}
            freshHarvestCharges={saveState.windowsillGarden.freshHarvestCharges}
            customFriend={saveState.customFriend}
            guidedHint={activeGuidedHint}
            hintsActive={hintsActive}
            kidsMode={saveState.kidsMode}
            hotIngredients={hotIngredients}
            coldGlassMode={coldGlassMode}
            cocktailIngredients={cocktailIngredients}
            blenderIngredients={blenderIngredients}
            whippedCream={whippedCream}
            selectedPastry={selectedPastry}
            onToggleKidsMode={handleToggleKidsMode}
            onToggleCafeArea={handleToggleCafeArea}
            onOpenGarden={() => {
              sound.playPop();
              setIsGardenOpen(true);
            }}
            onReplayVoice={handleReplayVoice}
            onSpeakGuidedHint={handleSpeakGuidedHint}
            onSpeakClip={handleSpeakClip}
            onToggleHints={handleToggleHints}
            onOpenHowToPlay={() => {
              sound.playPop();
              setIsHowToPlayOpen(true);
            }}
            onOpenStoryHub={handleOpenStoryHub}
            onOpenMysteryModal={(mode) => {
              sound.playPop();
              setMysteryModalMode(mode);
            }}
            onOpenStarlightModal={(mode) => {
              sound.playPop();
              setStarlightModalMode(mode);
            }}
            onOpenExpeditionModal={(mode, route) => {
              sound.playPop();
              setExpeditionPostcardRoute(route ?? null);
              setExpeditionModalMode(mode);
            }}
            onSelectMysteryDay1Choice={handleSelectMysteryDay1Choice}
            onSelectMysteryDay2Choice={handleSelectMysteryDay2Choice}
            onSelectStarlightDay1Choice={handleSelectStarlightDay1Choice}
            onSelectStarlightDay2Choice={handleSelectStarlightDay2Choice}
            onSelectExpeditionDay2Choice={handleSelectExpeditionDay2Choice}
            onPetMarzipan={handlePetMarzipan}
            onOpenMarzipanCare={() => {
              sound.playPop();
              setIsMarzipanCareOpen(true);
            }}
            onCatchSunbeam={handleCatchCounterSunbeam}
            onOpenWallArt={() => {
              sound.playPop();
              setIsWallArtOpen(true);
            }}
            onToggleMusicBox={handleToggleMusicBox}
            onOpenSecretCreator={() => {
              sound.playPop();
              setIsSecretCreatorOpen(true);
            }}
            onOpenFriendshipAlbum={() => {
              sound.playPop();
              setHasNewBestFriend(false);
              setIsFriendshipAlbumOpen(true);
            }}
            onOpenStationForOrder={handleOpenStationFromOrder}
            onDismissWorkbench={() => {
              sound.playPop();
              setIsWorkbenchOpen(false);
            }}
            onServe={handleServe}
            onClearTray={handleClearTray}
            onClearTrayDrink={() => {
              setTrayDrink(null);
              sound.playPop();
            }}
            onClearTrayPastry={() => {
              setTrayPastry(null);
              sound.playPop();
            }}
            onNextGuest={goToNextGuest}
          />

          {/* 3. Collapsible Slide-Up Barista Workbench Dock (85% panoramic café when closed!) */}
          <main className="landscape-compact-main relative z-20 flex shrink-0 flex-col bg-gradient-to-b from-[#DFC5A2] via-[#E7D2B6] to-[#DCBF9A] px-2 sm:px-4 lg:px-5 py-1.5 sm:py-2 shadow-[0_-8px_24px_rgba(68,38,18,0.16)]">
            <StationTabs
              activeTab={activeTab}
              isOpen={isWorkbenchOpen}
              suggestedTabs={suggestedTabs}
              highlightTab={activeGuidedHint?.highlightTab ?? null}
              dayProgress={saveState.dayProgress}
              puhBirthday={saveState.puhBirthday}
              recipeMystery={saveState.recipeMystery}
              lunaStarlight={saveState.lunaStarlight}
              travelerExpedition={saveState.travelerExpedition}
              unreadLettersCount={unreadLettersCount}
              onSelectTab={handleOpenStationTab}
              onToggleOpen={() => {
                sound.playPop();
                setIsWorkbenchOpen((prev) => !prev);
              }}
              onOpenDayJournal={(tab) => handleOpenStoryHub(tab ?? 'stories')}
            />

            <AnimatePresence initial={false}>
              {isWorkbenchOpen && (
                <motion.div
                  key="barista-drawer"
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 24, opacity: 0 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    data-workbench-drawer="open"
                    className="barista-workbench relative h-[320px] min-[390px]:h-[340px] sm:h-[268px] lg:h-[262px] rounded-b-2xl sm:rounded-b-3xl rounded-tr-2xl sm:rounded-tr-3xl border-2 border-[#8C6248] p-2 sm:p-2.5 overflow-hidden"
                  >
                    {activeTab === 'hot' && (
                      <HotDrinksStation
                        ingredients={hotIngredients}
                        latteArtDataUrl={hotLatteArtUrl}
                        isTakeawayOrder={
                          order.serviceMode === 'takeaway' && !order.isTravelerGuest
                        }
                        unlockedRecipes={saveState.unlockedRecipes}
                        guidedHint={activeGuidedHint}
                        onAddIngredient={handleAddHotIngredient}
                        onSetWarmMilkCount={handleSetWarmMilkCount}
                        onRemoveIngredient={handleRemoveHotIngredient}
                        onOpenLatteArt={() => {
                          sound.playPop();
                          setIsLatteArtOpen(true);
                        }}
                        onClear={handleClearHot}
                        onPutOnTray={handlePutHotOnTray}
                      />
                    )}

                    {activeTab === 'cold' && (
                      <ColdDrinksStation
                        glassMode={coldGlassMode}
                        cocktailIngredients={cocktailIngredients}
                        blenderIngredients={blenderIngredients}
                        pouredMilkshakeIngredients={pouredMilkshakeIngredients}
                        whippedCream={whippedCream}
                        isBlending={isBlending}
                        isTakeawayOrder={
                          order.serviceMode === 'takeaway' && !order.isTravelerGuest
                        }
                        guidedHint={activeGuidedHint}
                        onAddCocktailIngredient={handleAddCocktailIngredient}
                        onRemoveCocktailIngredient={handleRemoveCocktailIngredient}
                        onAddBlenderIngredient={handleAddBlenderIngredient}
                        onRemoveBlenderIngredient={handleRemoveBlenderIngredient}
                        onBlend={handleBlend}
                        onToggleWhippedCream={handleToggleWhippedCream}
                        onClearAll={handleClearCold}
                        onPutOnTray={handlePutColdOnTray}
                      />
                    )}

                    {activeTab === 'pastry' && (
                      <PastryStation
                        selectedPastry={selectedPastry}
                        isOvenWarming={isOvenWarming}
                        ovenProgress={ovenProgress}
                        unlockedRecipes={saveState.unlockedRecipes}
                        guidedHint={activeGuidedHint}
                        onSelectBase={handleSelectPastryBase}
                        onWarmCroissant={handleWarmCroissant}
                        onSetDonutGlaze={handleSetDonutGlaze}
                        onToggleDonutSprinkles={handleToggleDonutSprinkles}
                        onSetWaffleTopping={handleSetWaffleTopping}
                        onTogglePizzaTopping={handleTogglePizzaTopping}
                        onBakePizza={handleBakePizza}
                        onClear={handleClearPastry}
                        onPutOnTray={handlePutPastryOnTray}
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Lazy-Loaded Modals — chunks load only on demand for snappy mobile startup */}
          <Suspense fallback={null}>
            {isRecipeBookOpen && (
              <RecipeBookModal
                isOpen={isRecipeBookOpen}
                initialTab={activeTab}
                secretDrink={saveState.secretDrink}
                unlockedRecipes={saveState.unlockedRecipes}
                goldenCocoaUnlocked={isGoldenCocoaUnlocked(
                  saveState.recipeMystery
                )}
                starlightCocktailUnlocked={isStarlightCocktailUnlocked(
                  saveState.lunaStarlight
                )}
                travelerMochaUnlocked={isTravelerMochaUnlocked(
                  saveState.travelerExpedition
                )}
                onClose={() => {
                  sound.playPop();
                  setIsRecipeBookOpen(false);
                }}
                onOpenSecretCreator={() => {
                  sound.playPop();
                  setIsSecretCreatorOpen(true);
                }}
              />
            )}

            {isLatteArtOpen && (
              <LatteArtModal
                isOpen={isLatteArtOpen}
                initialDataUrl={hotLatteArtUrl}
                onClose={() => {
                  sound.playPop();
                  setIsLatteArtOpen(false);
                }}
                onSave={(dataUrl) => {
                  setHotLatteArtUrl(dataUrl);
                  setIsLatteArtOpen(false);
                }}
              />
            )}

            {pendingTakeawayDrink && (
              <TakeawayCupModal
                drink={pendingTakeawayDrink}
                unlockedRareStickers={saveState.unlockedRareStickers}
                onCancel={() => {
                  sound.playPop();
                  setPendingTakeawayDrink(null);
                  setPendingTakeawaySource(null);
                }}
                onConfirm={handleConfirmTakeaway}
              />
            )}

            {isSecretCreatorOpen && (
              <SecretDrinkModal
                isOpen={isSecretCreatorOpen}
                existingDrink={saveState.secretDrink}
                unlockedRecipes={saveState.unlockedRecipes}
                onClose={() => {
                  sound.playPop();
                  setIsSecretCreatorOpen(false);
                }}
                onSave={handleSaveSecretDrink}
              />
            )}

            {isShopOpen && (
              <ShopModal
                key={`shop-${shopInitialTab}`}
                isOpen={isShopOpen}
                initialTab={shopInitialTab}
                coins={saveState.coins}
                ownedAccessories={saveState.ownedAccessories}
                equippedAccessories={saveState.equippedAccessories}
                ownedDecor={saveState.ownedDecor}
                enabledDecor={saveState.enabledDecor}
                unlockedRecipes={saveState.unlockedRecipes}
                musicBoxPlaying={saveState.musicBoxPlaying}
                onClose={() => {
                  sound.playPop();
                  setIsShopOpen(false);
                }}
                onBuyAccessory={handleBuyAccessory}
                onToggleEquipAccessory={handleToggleEquipAccessory}
                onClearAccessories={handleClearAllAccessories}
                onBuyDecor={handleBuyDecor}
                onToggleDecor={handleToggleDecor}
                onToggleMusicBox={handleToggleMusicBox}
                onBuyRecipe={handleBuyRecipe}
                onOpenBackup={() => setIsBackupOpen(true)}
              />
            )}

            {isFriendshipAlbumOpen && (
              <FriendshipAlbumModal
                isOpen={isFriendshipAlbumOpen}
                friendship={saveState.friendship}
                unlockedRareStickers={saveState.unlockedRareStickers}
                travelerVisits={saveState.travelerVisits}
                livingFriendship={saveState.livingFriendship}
                customFriend={saveState.customFriend}
                onOpenCustomFriend={() => {
                  sound.playPop();
                  setIsFriendshipAlbumOpen(false);
                  setIsCustomFriendOpen(true);
                }}
                onClose={() => {
                  sound.playPop();
                  setIsFriendshipAlbumOpen(false);
                }}
              />
            )}

            {isBackupOpen && (
              <BackupModal
                isOpen={isBackupOpen}
                saveState={saveState}
                storageWarning={storageWarning}
                onClose={() => {
                  sound.playPop();
                  setIsBackupOpen(false);
                }}
                onImportSave={handleImportSave}
                onResetSave={handleResetSave}
              />
            )}

            {dayJournalMode &&
              !birthdayModalMode &&
              !mysteryModalMode &&
              !starlightModalMode &&
              !expeditionModalMode &&
              !isWallArtOpen && (
                <DayJournalModal
                  key={`${dayJournalMode}-${diaryInitialTab}`}
                  isOpen={true}
                  mode={dayJournalMode}
                  initialDiaryTab={diaryInitialTab}
                  dayProgress={saveState.dayProgress}
                  dayHistory={saveState.dayHistory}
                  weather={saveState.weather}
                  puhBirthday={saveState.puhBirthday}
                  recipeMystery={saveState.recipeMystery}
                  lunaStarlight={saveState.lunaStarlight}
                  travelerExpedition={saveState.travelerExpedition}
                  unlockedLetters={unlockedLetters}
                  readLetterIds={saveState.readLetterIds}
                  wallArt={saveState.wallArt}
                  onStartDay={handleStartMorningDay}
                  onAdvanceNextDay={handleAdvanceNextDay}
                  onOpenBirthdayChooser={() => {
                    sound.playPop();
                    setIsDiaryOpen(false);
                    setBirthdayModalMode('choose_theme');
                  }}
                  onOpenBirthdayPostcard={(theme) => {
                    sound.playPop();
                    setBirthdayPostcardTheme(theme ?? null);
                    setBirthdayModalMode('postcard');
                  }}
                  onOpenMysteryModal={(mode) => {
                    sound.playPop();
                    setIsDiaryOpen(false);
                    setMysteryModalMode(mode);
                  }}
                  onOpenStarlightModal={(mode) => {
                    sound.playPop();
                    setIsDiaryOpen(false);
                    setStarlightModalMode(mode);
                  }}
                  onOpenExpeditionModal={(mode, route) => {
                    sound.playPop();
                    setIsDiaryOpen(false);
                    setExpeditionPostcardRoute(route ?? null);
                    setExpeditionModalMode(mode);
                  }}
                  onMarkLetterRead={handleMarkLetterRead}
                  onOpenWallArt={() => {
                    sound.playPop();
                    voice.stop();
                    setIsDiaryOpen(false);
                    setIsWallArtOpen(true);
                  }}
                  onSpeakLetter={(letterId, fallbackText) =>
                    voice.speakLetter(letterId, fallbackText)
                  }
                  onClose={() => {
                    sound.playPop();
                    voice.stop();
                    setIsDiaryOpen(false);
                  }}
                />
              )}

            {expeditionModalMode && (
              <TravelerExpeditionModal
                key={`${expeditionModalMode}-${expeditionPostcardRoute ?? ''}`}
                isOpen={true}
                mode={expeditionModalMode}
                story={saveState.travelerExpedition}
                initialRoute={expeditionPostcardRoute}
                onSelectRouteAndStart={handleSelectExpeditionRoute}
                onToggleCompass={handleToggleCompass}
                onSwitchToChooser={() => {
                  sound.playPop();
                  setExpeditionModalMode('choose_route');
                }}
                onClose={() => {
                  sound.playPop();
                  setExpeditionModalMode(null);
                }}
              />
            )}

            {starlightModalMode && (
              <StarlightStoryModal
                isOpen={true}
                mode={starlightModalMode}
                story={saveState.lunaStarlight}
                onStartStarlight={handleStartStarlightChapter}
                onToggleStarfall={handleToggleStarfall}
                onToggleTelescope={handleToggleTelescope}
                onClose={() => {
                  sound.playPop();
                  setStarlightModalMode(null);
                }}
              />
            )}

            {mysteryModalMode && (
              <RecipeMysteryModal
                isOpen={true}
                mode={mysteryModalMode}
                story={saveState.recipeMystery}
                onStartMystery={handleStartRecipeMystery}
                onToggleCounterSouvenir={handleToggleMysterySouvenir}
                onClose={() => {
                  sound.playPop();
                  setMysteryModalMode(null);
                }}
              />
            )}

            {birthdayModalMode && (
              <BirthdayStoryModal
                isOpen={true}
                mode={birthdayModalMode}
                story={saveState.puhBirthday}
                initialPostcardTheme={birthdayPostcardTheme}
                onSelectThemeAndStart={handleSelectBirthdayTheme}
                onToggleKeepDecor={handleToggleBirthdayDecor}
                onSwitchToChooser={() => {
                  sound.playPop();
                  setBirthdayModalMode('choose_theme');
                }}
                onClose={() => {
                  sound.playPop();
                  setBirthdayModalMode(null);
                }}
              />
            )}

            {isWallArtOpen && (
              <WallArtModal
                isOpen={isWallArtOpen}
                wallArt={saveState.wallArt}
                onSave={handleSaveWallArt}
                onClose={() => {
                  sound.playPop();
                  setIsWallArtOpen(false);
                }}
              />
            )}

            {isMarzipanCareOpen && (
              <MarzipanCareModal
                isOpen={isMarzipanCareOpen}
                coins={saveState.coins}
                currentDayNumber={saveState.dayProgress.dayNumber}
                equippedAccessories={saveState.equippedAccessories}
                care={saveState.marzipanCare}
                onGiveTreat={handleGiveMarzipanTreat}
                onCompleteYarnRound={handleCompleteYarnRound}
                onCompleteSunbeamRound={handleCompleteSunbeamRound}
                onCompleteBrushRound={handleCompleteBrushRound}
                onOpenWardrobe={() => {
                  setIsMarzipanCareOpen(false);
                  setShopInitialTab('wardrobe');
                  setIsShopOpen(true);
                }}
                onClose={() => {
                  sound.playPop();
                  setIsMarzipanCareOpen(false);
                }}
              />
            )}

            {isGardenOpen && (
              <WindowsillGardenModal
                isOpen={isGardenOpen}
                garden={saveState.windowsillGarden}
                onWaterPlant={handleWaterGardenPlant}
                onHarvestPlant={handleHarvestGardenPlant}
                onClose={() => {
                  sound.playPop();
                  setIsGardenOpen(false);
                }}
              />
            )}

            {isCustomFriendOpen && (
              <CustomFriendModal
                isOpen={isCustomFriendOpen}
                existingFriend={saveState.customFriend}
                onSave={handleSaveCustomFriend}
                onClose={() => {
                  sound.playPop();
                  setIsCustomFriendOpen(false);
                }}
              />
            )}

            {isHowToPlayOpen && (
              <HowToPlayModal
                isOpen={isHowToPlayOpen}
                isFirstVisit={saveState.servedCount === 0}
                onClose={handleCloseHowToPlay}
                onStartWithHints={() => {
                  markIntroSeenFlag();
                  sound.playPop();
                  setIsHowToPlayOpen(false);
                  setHintsOverride({ orderId: order.id, enabled: true });
                }}
              />
            )}
          </Suspense>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
