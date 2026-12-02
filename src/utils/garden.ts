import type {
  GardenGrowthStage,
  GardenPlantId,
  WindowsillGardenState,
} from '../types/game';

export const GARDEN_PLANT_ORDER: readonly GardenPlantId[] = [
  'mint',
  'strawberry',
  'chamomile',
  'cherry_tomato',
];

export const GARDEN_HARVEST_COINS = 5;
export const FRESH_HARVEST_SERVE_BONUS = 5;

export interface GardenPlantMeta {
  id: GardenPlantId;
  name: string;
  emoji: string;
  ripeNote: string;
  potTint: string;
  potBorder: string;
  cardBg: string;
  leafColor: string;
  bloomColor: string;
}

export const GARDEN_PLANTS: Record<GardenPlantId, GardenPlantMeta> = {
  mint: {
    id: 'mint',
    name: 'Духмяна м’ята',
    emoji: '🌿',
    ripeNote: 'Свіжі листочки для коктейлів і чаю!',
    potTint: '#D98C62',
    potBorder: '#9A5936',
    cardBg: '#EDF8F0',
    leafColor: '#4BA86A',
    bloomColor: '#98E0AF',
  },
  strawberry: {
    id: 'strawberry',
    name: 'Солодка суничка',
    emoji: '🍓',
    ripeNote: 'Соковиті ягідки для вафель і мілкшейків!',
    potTint: '#E09270',
    potBorder: '#9F583B',
    cardBg: '#FDF0F4',
    leafColor: '#56A667',
    bloomColor: '#E84A6F',
  },
  chamomile: {
    id: 'chamomile',
    name: 'Сонячна ромашка',
    emoji: '🌼',
    ripeNote: 'Ароматні квіточки для затишку в залі!',
    potTint: '#DDA06B',
    potBorder: '#9A6434',
    cardBg: '#FFF8E3',
    leafColor: '#67AD6E',
    bloomColor: '#F7C948',
  },
  cherry_tomato: {
    id: 'cherry_tomato',
    name: 'Томати чері',
    emoji: '🍅',
    ripeNote: 'Стиглі червоненькі томати для міні-піци!',
    potTint: '#D4835E',
    potBorder: '#8F4D30',
    cardBg: '#FFF2EB',
    leafColor: '#4C9B5C',
    bloomColor: '#E8533B',
  },
};

export const GARDEN_STAGE_LABELS: Record<GardenGrowthStage, string> = {
  0: 'Насіннячко',
  1: 'Паросток',
  2: 'Бутончик',
  3: 'Стиглий врожай!',
};

export function createInitialGardenState(): WindowsillGardenState {
  return {
    slots: {
      mint: 1,
      strawberry: 2,
      chamomile: 1,
      cherry_tomato: 1,
    },
    harvestCount: 0,
    freshHarvestCharges: 0,
  };
}

/** Waters a single pot (+1 growth stage up to 3). Positive-only, never hurts or over-waters! */
export function waterGardenPlant(
  state: WindowsillGardenState,
  plantId: GardenPlantId
): { nextState: WindowsillGardenState; grew: boolean; nowRipe: boolean } {
  const current = state.slots[plantId] ?? 0;
  if (current >= 3) {
    return { nextState: state, grew: false, nowRipe: true };
  }
  const nextStage = (current + 1) as GardenGrowthStage;
  return {
    nextState: {
      ...state,
      slots: {
        ...state.slots,
        [plantId]: nextStage,
      },
    },
    grew: true,
    nowRipe: nextStage === 3,
  };
}

/** Harvests a ripe (stage 3) plant: resets pot to fresh sprout (stage 1), grants +5 fish + 1 Fresh Harvest charge! */
export function harvestGardenPlant(
  state: WindowsillGardenState,
  plantId: GardenPlantId
): {
  nextState: WindowsillGardenState;
  harvested: boolean;
  coinsEarned: number;
} {
  if ((state.slots[plantId] ?? 0) < 3) {
    return { nextState: state, harvested: false, coinsEarned: 0 };
  }
  return {
    nextState: {
      ...state,
      slots: {
        ...state.slots,
        [plantId]: 1,
      },
      harvestCount: state.harvestCount + 1,
      freshHarvestCharges: Math.min(9, state.freshHarvestCharges + 1),
    },
    harvested: true,
    coinsEarned: GARDEN_HARVEST_COINS,
  };
}

/** Gently nurtures the lowest unripe pot by +1 stage after serving guests in the café! */
export function nurtureGardenOnServe(
  state: WindowsillGardenState
): WindowsillGardenState {
  let target: GardenPlantId | null = null;
  let minStage = 3;
  for (const id of GARDEN_PLANT_ORDER) {
    const st = state.slots[id] ?? 0;
    if (st < minStage) {
      minStage = st;
      target = id;
    }
  }
  if (!target) return state;
  return {
    ...state,
    slots: {
      ...state.slots,
      [target]: (minStage + 1) as GardenGrowthStage,
    },
  };
}

export function countRipeGardenPlants(state: WindowsillGardenState): number {
  return GARDEN_PLANT_ORDER.filter((id) => (state.slots[id] ?? 0) >= 3).length;
}
