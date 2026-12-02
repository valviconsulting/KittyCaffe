import type {
  GuestEmotion,
  GuestId,
  MarzipanCareState,
  MarzipanPose,
  WeatherType,
} from '../types/game';

export const MARZIPAN_JOY_MAX = 3;
export const MARZIPAN_GIFT_BOX_COINS = 10;
export const MARZIPAN_SUNBEAM_COINS = 1;
export const MARZIPAN_IDLE_SLEEP_MS = 45_000;

export type MarzipanJoyPillar = 'satiety' | 'play' | 'affection';

export type MarzipanTreatId = 'fish_crunch' | 'cat_milk' | 'salmon_delight';

export interface MarzipanPoseInput {
  isPurring: boolean;
  emotion: GuestEmotion;
  isGreetingGuest: boolean;
  justCaughtSunbeam?: boolean;
  isIdleSleep?: boolean;
  isDayComplete?: boolean;
}

/**
 * Pure state machine deciding Marzipan's lively pose on the café counter.
 * Marzipan stays awake and interactive during active play and ONLY naps (`sleeping`)
 * after ~45s of calm inactivity or when the evening shift wraps up!
 */
export function resolveMarzipanPose(input: MarzipanPoseInput): MarzipanPose {
  if (input.isPurring || input.justCaughtSunbeam || input.emotion === 'happy') {
    return 'happy';
  }
  if (input.emotion === 'no_coffee' || input.emotion === 'surprised') {
    return 'oops';
  }
  if (input.isGreetingGuest) {
    return 'wave';
  }
  if (input.isIdleSleep || input.isDayComplete) {
    return 'sleeping';
  }
  return 'awake';
}

export interface AdvanceMarzipanJoyResult {
  nextCare: MarzipanCareState;
  giftBoxTriggered: boolean;
  bonusCoins: number;
}

/**
 * Positive-only joy meter progression (zero decay, zero sadness!).
 * Filling all 3 joy pillars (Ситість + Веселощі + Ніжність to 3/3 each)
 * unlocks a celebratory Gift Box from Marzipan (+10 fish coins) and starts
 * a fresh surprise cycle.
 */
export function advanceMarzipanJoy(
  care: MarzipanCareState,
  pillar: MarzipanJoyPillar
): AdvanceMarzipanJoyResult {
  const clampJoy = (n: number) =>
    Math.max(0, Math.min(MARZIPAN_JOY_MAX, Math.floor(n)));

  let joySatiety = clampJoy(care.joySatiety);
  let joyPlay = clampJoy(care.joyPlay);
  let joyAffection = clampJoy(care.joyAffection);

  if (pillar === 'satiety') {
    joySatiety = Math.min(MARZIPAN_JOY_MAX, joySatiety + 1);
  } else if (pillar === 'play') {
    joyPlay = Math.min(MARZIPAN_JOY_MAX, joyPlay + 1);
  } else {
    joyAffection = Math.min(MARZIPAN_JOY_MAX, joyAffection + 1);
  }

  const allFull =
    joySatiety >= MARZIPAN_JOY_MAX &&
    joyPlay >= MARZIPAN_JOY_MAX &&
    joyAffection >= MARZIPAN_JOY_MAX;

  if (allFull) {
    return {
      nextCare: {
        ...care,
        joySatiety: 0,
        joyPlay: 0,
        joyAffection: 0,
        giftBoxesClaimed: care.giftBoxesClaimed + 1,
      },
      giftBoxTriggered: true,
      bonusCoins: MARZIPAN_GIFT_BOX_COINS,
    };
  }

  return {
    nextCare: {
      ...care,
      joySatiety,
      joyPlay,
      joyAffection,
    },
    giftBoxTriggered: false,
    bonusCoins: 0,
  };
}

const HONORARY_WAVE_BUBBLES: Record<'mariyka' | 'anyutka' | 'sisters', readonly string[]> = {
  mariyka: [
    'Привіт, Марійко! 🐾💖',
    'Ура, Марійка прийшла! ✨',
    'Марійко, я так радий! 🐱',
  ],
  anyutka: [
    'Ура, Анютка прийшла! 👑',
    'Привіт, хазяйко Анютко! 💖',
    'Анютко, ти найкраща! ✨',
  ],
  sisters: [
    'Ого, обидві сестрички! 🎉',
    'Анютка й Марійка разом! 💖',
    'Сьогодні справжнє свято! ✨',
  ],
};

const WEATHER_WAVE_BUBBLES: Record<WeatherType, readonly string[]> = {
  sunny: ['Привіт, друже! ☀️', 'Радий тебе бачити! 🐾', 'Ласкаво просимо! ✨'],
  rainy: ['Заходь грітися! 🌧️', 'У нас сухо й затишно! 🐾', 'Привіт! Чайку чи какао? ☕'],
  snowy: ['Ой, який пухкий сніжок! ❄️', 'Грій лапки у нас! 🐾', 'Привіт у зимовій казці! ✨'],
};

const OOPS_BUBBLES: readonly string[] = [
  'Ой-ой! Нічого, спробуймо ще! 🐾',
  'Хи-хи, буває! Я підкажу! ✨',
  'Тихенько, зараз усе виправимо! 💛',
];

const HAPPY_SERVE_BUBBLES: readonly string[] = [
  'Мур-ура! Яка смакота! ✨',
  'Ти справжня чарівниця! 💖',
  'Браво! Гість у захваті! 🐾',
  'Смачнющо вийшло! 🎉',
];

export function getMarzipanCounterBubble(input: {
  pose: MarzipanPose;
  guestId: GuestId;
  weather: WeatherType;
  orderId: number;
  emotion: GuestEmotion;
  justCaughtSunbeam?: boolean;
  sunbeamCatches?: number;
}): string | null {
  if (input.justCaughtSunbeam) {
    return `Спіймав промінчик! +${MARZIPAN_SUNBEAM_COINS} 🐟 ✨`;
  }
  if (input.pose === 'oops') {
    if (input.emotion === 'no_coffee') {
      return 'Ой! Пуху краще молочко! 🥛';
    }
    return OOPS_BUBBLES[Math.abs(input.orderId) % OOPS_BUBBLES.length];
  }
  if (input.pose === 'wave') {
    if (
      input.guestId === 'mariyka' ||
      input.guestId === 'anyutka' ||
      input.guestId === 'sisters'
    ) {
      const pool = HONORARY_WAVE_BUBBLES[input.guestId];
      return pool[Math.abs(input.orderId) % pool.length];
    }
    const pool = WEATHER_WAVE_BUBBLES[input.weather];
    return pool[Math.abs(input.orderId) % pool.length];
  }
  if (input.emotion === 'happy') {
    return HAPPY_SERVE_BUBBLES[Math.abs(input.orderId) % HAPPY_SERVE_BUBBLES.length];
  }
  return null;
}

export const MARZIPAN_TREAT_CATALOG: ReadonlyArray<{
  id: MarzipanTreatId;
  name: string;
  emoji: string;
  cost: number;
  freeLabel: string;
  reaction: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
}> = [
  {
    id: 'fish_crunch',
    name: 'Хрумка рибка',
    emoji: '🐟',
    cost: 0,
    freeLabel: 'У мисочці ♥',
    reaction: 'Хрум-хрум! Дякую за хрумку котячу рибку! Муррр~ ♥',
    bgGradient: 'linear-gradient(155deg, #FFF9EB 0%, #F7DFAC 100%)',
    borderColor: '#B98744',
    textColor: '#52341C',
  },
  {
    id: 'cat_milk',
    name: 'Котяче молочко',
    emoji: '🥛',
    cost: 0,
    freeLabel: 'У мисочці ♥',
    reaction: 'Сьорб-сьорб! Тепле молочко для котиків — просто мрія! 🥛♥',
    bgGradient: 'linear-gradient(155deg, #F4FAFE 0%, #D9ECF8 100%)',
    borderColor: '#7EAAC7',
    textColor: '#2F4E66',
  },
  {
    id: 'salmon_delight',
    name: 'Лосось-делікатес',
    emoji: '🍣',
    cost: 5,
    freeLabel: '5 🐟',
    reaction: 'МЯУ!! Лососевий делікатес — я найщасливіший котик у світі!! ✨♥',
    bgGradient: 'linear-gradient(155deg, #FFF1F4 0%, #F8CED8 100%)',
    borderColor: '#C4758C',
    textColor: '#7A2D45',
  },
];

export const MARZIPAN_BRUSH_REACTIONS: readonly string[] = [
  'Муррр~ Як м’якенько щіточка чухає за вушком! ✨',
  'Мрррр… шерстка аж блищить, як золотко! 💛',
  'Ой, лоскотно під животиком! Хи-хи, мур-мур! 💖',
  'Ще трошки! Найзатишніший спа-салон у світі! 🐾',
];

export const MARZIPAN_SUNBEAM_REACTIONS: readonly string[] = [
  'Стриб! Я майже спіймав золотого зайчика! ✨',
  'Туп-туп лапками! Промінчику, не тікай! ☀️',
  'Мяу-ха-ха! Оце так весела гонитва по килимку! 🐾',
];
