import type {
  CustomFriendAccessory,
  CustomFriendProfile,
  CustomFriendSpecies,
  DrinkRecipeId,
  PastryRecipeId,
} from '../types/game';

export const CUSTOM_FRIEND_SPECIES: ReadonlyArray<{
  id: CustomFriendSpecies;
  label: string;
  emoji: string;
}> = [
  { id: 'kitty', label: 'Котик', emoji: '🐱' },
  { id: 'bunny', label: 'Кролик', emoji: '🐰' },
  { id: 'puppy', label: 'Песик', emoji: '🐶' },
  { id: 'bear', label: 'Ведмедик', emoji: '🐻' },
  { id: 'fox', label: 'Лисичка', emoji: '🦊' },
  { id: 'panda', label: 'Пандочка', emoji: '🐼' },
];

export const CUSTOM_FRIEND_PALETTES: ReadonlyArray<{
  id: string;
  label: string;
  furColor: string;
  earAccentColor: string;
}> = [
  { id: 'peach', label: 'Персиковий', furColor: '#F3B47E', earAccentColor: '#F8D4DC' },
  { id: 'cream', label: 'Ванільний', furColor: '#F6E5C8', earAccentColor: '#F4BFC9' },
  { id: 'caramel', label: 'Карамельний', furColor: '#C98A54', earAccentColor: '#F2C7A4' },
  { id: 'lavender', label: 'Лавандовий', furColor: '#CDB7E8', earAccentColor: '#F7D2E2' },
  { id: 'mint', label: 'М’ятний', furColor: '#A7D8BE', earAccentColor: '#F5F0D8' },
  { id: 'sky', label: 'Небесний', furColor: '#A8CDE8', earAccentColor: '#F6D6E2' },
  { id: 'berry', label: 'Полуничний', furColor: '#F2A9BE', earAccentColor: '#FFF0F5' },
  { id: 'cocoa', label: 'Шоколадний', furColor: '#8F6144', earAccentColor: '#E5BC9C' },
];

export const CUSTOM_FRIEND_ACCESSORIES: ReadonlyArray<{
  id: CustomFriendAccessory;
  label: string;
  emoji: string;
}> = [
  { id: 'none', label: 'Без прикрас', emoji: '✨' },
  { id: 'bow', label: 'Бантик', emoji: '🎀' },
  { id: 'hat', label: 'Капелюшок', emoji: '👒' },
  { id: 'glasses', label: 'Окуляри', emoji: '👓' },
  { id: 'scarf', label: 'Шарфик', emoji: '🧣' },
  { id: 'crown', label: 'Корона', emoji: '👑' },
];

/** 100% kid-safe, caffeine-free favorite drinks for the player's custom friend */
export const CUSTOM_FRIEND_DRINK_CHOICES: ReadonlyArray<{
  id: DrinkRecipeId;
  label: string;
  emoji: string;
}> = [
  { id: 'cocoa_marshmallow', label: 'Какао з маршмелоу', emoji: '☕' },
  { id: 'hot_chocolate', label: 'Гарячий шоколад', emoji: '🍫' },
  { id: 'babyccino', label: 'Бебічіно', emoji: '🥛' },
  { id: 'strawberry_milkshake', label: 'Полуничний мілкшейк', emoji: '🍓' },
  { id: 'vanilla_milkshake', label: 'Ванільний мілкшейк', emoji: '🍦' },
  { id: 'kids_mojito', label: 'Дитячий Мохіто', emoji: '🌿' },
  { id: 'sunrise', label: 'Коктейль «Світанок»', emoji: '🌅' },
  { id: 'berry_fizz', label: 'Ягідний шипунчик', emoji: '🫧' },
];

export const CUSTOM_FRIEND_PASTRY_CHOICES: ReadonlyArray<{
  id: PastryRecipeId;
  label: string;
  emoji: string;
}> = [
  { id: 'donut_pink_sprinkles', label: 'Рожевий пончик', emoji: '🍩' },
  { id: 'warm_croissant', label: 'Теплий круасан', emoji: '🥐' },
  { id: 'chocolate_cookie', label: 'Шоколадне печиво', emoji: '🍪' },
  { id: 'waffle_berry', label: 'Ягідна вафля', emoji: '🧇' },
  { id: 'pizza_margherita', label: 'Піца «Маргарита»', emoji: '🍕' },
  { id: 'pizza_cheese_corn', label: 'Сирна піца з кукурудзою', emoji: '🌽' },
];

export const CUSTOM_FRIEND_SUGGESTED_NAMES: readonly string[] = [
  'Зефірка',
  'Хмаринка',
  'Карамелька',
  'Пломбір',
  'Перлинка',
  'Бананчик',
];

export const DEFAULT_CUSTOM_FRIEND_DRAFT: CustomFriendProfile = {
  enabled: true,
  name: 'Зефірка',
  species: 'bunny',
  furColor: '#F3B47E',
  earAccentColor: '#F8D4DC',
  accessory: 'bow',
  favoriteDrinkId: 'cocoa_marshmallow',
  favoritePastryId: 'donut_pink_sprinkles',
};

export const VALID_CUSTOM_SPECIES: readonly CustomFriendSpecies[] = [
  'bunny',
  'kitty',
  'puppy',
  'bear',
  'fox',
  'panda',
];

export const VALID_CUSTOM_ACCESSORIES: readonly CustomFriendAccessory[] = [
  'none',
  'bow',
  'hat',
  'glasses',
  'scarf',
  'crown',
];

export const VALID_CUSTOM_DRINK_IDS: readonly DrinkRecipeId[] =
  CUSTOM_FRIEND_DRINK_CHOICES.map((d) => d.id);

export const VALID_CUSTOM_PASTRY_IDS: readonly PastryRecipeId[] =
  CUSTOM_FRIEND_PASTRY_CHOICES.map((p) => p.id);
