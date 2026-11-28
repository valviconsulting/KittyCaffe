import type {
  BlenderIngredientId,
  DrinkRecipeId,
  HotIngredientId,
  Order,
  PastryRecipeId,
  PizzaToppingId,
  PreparedDrink,
  PreparedPastry,
  SecretDrinkRecipe,
  TallGlassIngredientId,
  UnlockableRecipeId,
  ValidationResult,
} from '../types/game';

export interface IngredientMeta<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
  badgeBg: string;
  badgeText: string;
  buttonBg: string;
  buttonGradient: string;
  buttonBorder: string;
  maxCount?: number;
}

export const HOT_INGREDIENTS: IngredientMeta<HotIngredientId>[] = [
  {
    id: 'espresso',
    label: 'Еспресо',
    shortLabel: 'Еспресо',
    badgeBg: '#6B3E26',
    badgeText: '#FFF8F0',
    buttonBg: '#ECD7C4',
    buttonGradient: 'linear-gradient(155deg, #F7EAE0 0%, #E7CCB3 100%)',
    buttonBorder: '#7A523B',
    maxCount: 1,
  },
  {
    id: 'hotWater',
    label: 'Гаряча вода',
    shortLabel: 'Гаряча вода',
    badgeBg: '#BCE2F0',
    badgeText: '#2A5568',
    buttonBg: '#DCF1FA',
    buttonGradient: 'linear-gradient(155deg, #EFFAFF 0%, #C6E8F6 100%)',
    buttonBorder: '#6999AE',
    maxCount: 1,
  },
  {
    id: 'warmMilk',
    label: 'Тепле молоко',
    shortLabel: 'Тепле молоко',
    badgeBg: '#FFF3DC',
    badgeText: '#7D512D',
    buttonBg: '#FCF2DE',
    buttonGradient: 'linear-gradient(155deg, #FFFDF7 0%, #F5E3C2 100%)',
    buttonBorder: '#9A744B',
    maxCount: 2,
  },
  {
    id: 'foam',
    label: 'Пишна пінка',
    shortLabel: 'Пишна пінка',
    badgeBg: '#FDE8EF',
    badgeText: '#8A465C',
    buttonBg: '#FDEAF0',
    buttonGradient: 'linear-gradient(155deg, #FFF8FA 0%, #F7D8E2 100%)',
    buttonBorder: '#B07486',
    maxCount: 1,
  },
  {
    id: 'cocoa',
    label: 'Какао',
    shortLabel: 'Какао',
    badgeBg: '#8B5434',
    badgeText: '#FFF8F0',
    buttonBg: '#EED6C0',
    buttonGradient: 'linear-gradient(155deg, #F8EBE0 0%, #E5C1A2 100%)',
    buttonBorder: '#84563A',
    maxCount: 1,
  },
  {
    id: 'cinnamon',
    label: 'Кориця',
    shortLabel: 'Кориця',
    badgeBg: '#D48A4C',
    badgeText: '#FFFDF9',
    buttonBg: '#F9E1BE',
    buttonGradient: 'linear-gradient(155deg, #FEF4E2 0%, #EFC895 100%)',
    buttonBorder: '#9F6A38',
    maxCount: 1,
  },
  {
    id: 'marshmallow',
    label: 'Маршмелоу',
    shortLabel: 'Маршмелоу',
    badgeBg: '#FADADD',
    badgeText: '#8A3F54',
    buttonBg: '#FCE5EC',
    buttonGradient: 'linear-gradient(155deg, #FFF4F7 0%, #F6CCD8 100%)',
    buttonBorder: '#B46F83',
    maxCount: 1,
  },
  {
    id: 'matcha',
    label: 'Матча',
    shortLabel: 'Матча',
    badgeBg: '#D4EED3',
    badgeText: '#235E31',
    buttonBg: '#E3F5E2',
    buttonGradient: 'linear-gradient(155deg, #F1FBF0 0%, #BEE2BE 100%)',
    buttonBorder: '#578E5D',
    maxCount: 1,
  },
];

export function getVisibleHotIngredients(
  unlockedRecipes: UnlockableRecipeId[] = []
): IngredientMeta<HotIngredientId>[] {
  const hasMatcha = unlockedRecipes.includes('matcha_latte');
  return hasMatcha
    ? HOT_INGREDIENTS
    : HOT_INGREDIENTS.filter((i) => i.id !== 'matcha');
}

export const TALL_GLASS_INGREDIENTS: IngredientMeta<TallGlassIngredientId>[] = [
  {
    id: 'ice',
    label: 'Лід',
    shortLabel: 'Лід',
    badgeBg: '#D3F1FA',
    badgeText: '#2B6175',
    buttonBg: '#E2F6FD',
    buttonGradient: 'linear-gradient(155deg, #F2FCFF 0%, #C6EBF9 100%)',
    buttonBorder: '#699DB2',
  },
  {
    id: 'soda',
    label: 'Газована вода',
    shortLabel: 'Газована вода',
    badgeBg: '#D9F5EC',
    badgeText: '#236652',
    buttonBg: '#E1F6EE',
    buttonGradient: 'linear-gradient(155deg, #F2FCF8 0%, #C4EBDC 100%)',
    buttonBorder: '#5C9B83',
  },
  {
    id: 'orangeJuice',
    label: 'Апельсиновий сік',
    shortLabel: 'Апельс. сік',
    badgeBg: '#FFE0A3',
    badgeText: '#8B4F11',
    buttonBg: '#FCEAC8',
    buttonGradient: 'linear-gradient(155deg, #FFF7E5 0%, #F7D18E 100%)',
    buttonBorder: '#B47934',
  },
  {
    id: 'strawberrySyrup',
    label: 'Полуничний сироп',
    shortLabel: 'Полунич. сироп',
    badgeBg: '#FFC8D6',
    badgeText: '#922947',
    buttonBg: '#FCE2EA',
    buttonGradient: 'linear-gradient(155deg, #FFF2F6 0%, #F5BFCE 100%)',
    buttonBorder: '#B66079',
  },
  {
    id: 'mint',
    label: 'М’ята',
    shortLabel: 'М’ята',
    badgeBg: '#C4EED4',
    badgeText: '#1F6340',
    buttonBg: '#DDF4E5',
    buttonGradient: 'linear-gradient(155deg, #EFFBF3 0%, #BFE7CD 100%)',
    buttonBorder: '#56946F',
  },
  {
    id: 'lemon',
    label: 'Лимон',
    shortLabel: 'Лимон',
    badgeBg: '#FFF4B2',
    badgeText: '#7D6310',
    buttonBg: '#FCF5CA',
    buttonGradient: 'linear-gradient(155deg, #FFFDF0 0%, #F5E395 100%)',
    buttonBorder: '#AD9134',
  },
];

export const BLENDER_INGREDIENTS: IngredientMeta<BlenderIngredientId>[] = [
  {
    id: 'coldMilk',
    label: 'Холодне молоко',
    shortLabel: 'Холодне молоко',
    badgeBg: '#E3F2FA',
    badgeText: '#2F5C77',
    buttonBg: '#E8F4FB',
    buttonGradient: 'linear-gradient(155deg, #F6FBFE 0%, #D3E9F6 100%)',
    buttonBorder: '#6D9AB2',
  },
  {
    id: 'iceCream',
    label: 'Морозиво',
    shortLabel: 'Морозиво',
    badgeBg: '#FFF0C9',
    badgeText: '#82571C',
    buttonBg: '#FCF2D4',
    buttonGradient: 'linear-gradient(155deg, #FFFBF0 0%, #F5DFA9 100%)',
    buttonBorder: '#A98143',
  },
  {
    id: 'strawberrySyrup',
    label: 'Полуничний сироп',
    shortLabel: 'Полунич. сироп',
    badgeBg: '#FFC8D6',
    badgeText: '#922947',
    buttonBg: '#FCE2EA',
    buttonGradient: 'linear-gradient(155deg, #FFF2F6 0%, #F5BFCE 100%)',
    buttonBorder: '#B66079',
  },
];

export const HOT_INGREDIENT_LABELS: Record<HotIngredientId, string> = {
  espresso: 'Еспресо',
  hotWater: 'Гаряча вода',
  warmMilk: 'Тепле молоко',
  foam: 'Пишна пінка',
  cocoa: 'Какао',
  cinnamon: 'Кориця',
  marshmallow: 'Маршмелоу',
  matcha: 'Матча',
};

export const TALL_INGREDIENT_LABELS: Record<TallGlassIngredientId, string> = {
  ice: 'Лід',
  soda: 'Газована вода',
  orangeJuice: 'Апельсиновий сік',
  strawberrySyrup: 'Полуничний сироп',
  mint: 'М’ята',
  lemon: 'Лимон',
};

export const BLENDER_INGREDIENT_LABELS: Record<BlenderIngredientId, string> = {
  coldMilk: 'Холодне молоко',
  iceCream: 'Морозиво',
  strawberrySyrup: 'Полуничний сироп',
};

export interface DrinkRecipe {
  id: DrinkRecipeId;
  name: string;
  bookTab: 'hot' | 'cold';
  category: 'hot' | 'cocktail' | 'milkshake';
  hotIngredients?: Partial<Record<HotIngredientId, number>>;
  cocktailIngredients?: TallGlassIngredientId[];
  milkshakeIngredients?: BlenderIngredientId[];
  needsWhippedCream?: boolean;
  badges: string[];
  funFact: string;
  specialTip?: string;
  unlockableId?: UnlockableRecipeId;
  /** True when unlocked permanently by solving a Story Chapter (e.g. Chapter 2 Golden Cocoa) */
  storyUnlocked?: boolean;
  sampleDrink: PreparedDrink;
}

export const DRINK_RECIPES: Record<DrinkRecipeId, DrinkRecipe> = {
  espresso: {
    id: 'espresso',
    name: 'Еспресо',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1 },
    badges: ['Еспресо'],
    funFact: 'Слово «еспресо» прийшло з Італії й означає напій, приготований спеціально для тебе тут і зараз!',
    sampleDrink: { category: 'hot', ingredients: { espresso: 1 } },
  },
  americano: {
    id: 'americano',
    name: 'Американо',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, hotWater: 1 },
    badges: ['Еспресо', 'Гаряча вода'],
    funFact: 'Американо м’якший за еспресо, бо гаряча вода робить смак ніжнішим і більшим за об’ємом.',
    sampleDrink: { category: 'hot', ingredients: { espresso: 1, hotWater: 1 } },
  },
  espresso_macchiato: {
    id: 'espresso_macchiato',
    name: 'Макіато',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, foam: 1 },
    badges: ['Еспресо', 'Пишна пінка'],
    funFact: 'Італійською «макіато» означає «з цяткою» — це ароматне еспресо з ніжною ложечкою молочної пінки зверху!',
    sampleDrink: { category: 'hot', ingredients: { espresso: 1, foam: 1 } },
  },
  cappuccino: {
    id: 'cappuccino',
    name: 'Капучино',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, warmMilk: 1, foam: 1 },
    badges: ['Еспресо', 'Тепле молоко', 'Пишна пінка'],
    funFact: 'Головна окраса капучино — хмаринка пишної молочної пінки, на якій бариста часто малюють котиків!',
    sampleDrink: { category: 'hot', ingredients: { espresso: 1, warmMilk: 1, foam: 1 } },
  },
  cappuccino_cinnamon: {
    id: 'cappuccino_cinnamon',
    name: 'Капучино з корицею',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, warmMilk: 1, foam: 1, cinnamon: 1 },
    badges: ['Еспресо', 'Тепле молоко', 'Пишна пінка', 'Кориця'],
    funFact: 'Кориця — це духмяна кора тропічного дерева. Її теплий аромат одразу створює затишок!',
    sampleDrink: {
      category: 'hot',
      ingredients: { espresso: 1, warmMilk: 1, foam: 1, cinnamon: 1 },
    },
  },
  latte: {
    id: 'latte',
    name: 'Лате',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, warmMilk: 2 },
    badges: ['2× Тепле молоко', 'Еспресо'],
    specialTip: 'Секрет лате: натисни «Тепле молоко» двічі — у лате вдвічі більше молока!',
    funFact: 'Італійською «latte» буквально означає «молоко», тому його тут удвічі більше, ніж у звичайній каві!',
    sampleDrink: { category: 'hot', ingredients: { espresso: 1, warmMilk: 2 } },
  },
  cinnamon_latte: {
    id: 'cinnamon_latte',
    name: 'Лате з корицею',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { espresso: 1, warmMilk: 2, cinnamon: 1 },
    badges: ['2× Тепле молоко', 'Еспресо', 'Кориця'],
    specialTip: 'Подвійна порція теплого молока, еспресо та щіпка запашної кориці!',
    funFact: 'Ніжний вершковий лате із корицею пахне справжньою домашньою випічкою!',
    sampleDrink: {
      category: 'hot',
      ingredients: { espresso: 1, warmMilk: 2, cinnamon: 1 },
    },
  },
  babyccino: {
    id: 'babyccino',
    name: 'Бебічино',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { warmMilk: 1, foam: 1, cinnamon: 1 },
    badges: ['Тепле молоко', 'Пишна пінка', 'Кориця'],
    specialTip: 'Зовсім без кави — ідеально для кошенят і дітей!',
    funFact: 'Бебічино вигадали спеціально для маленьких гостей кав’ярень: пухка молочна пінка й жодної краплі кави.',
    sampleDrink: {
      category: 'hot',
      ingredients: { warmMilk: 1, foam: 1, cinnamon: 1 },
    },
  },
  vanilla_milk_cloud: {
    id: 'vanilla_milk_cloud',
    name: 'Молочна хмаринка',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { warmMilk: 1, foam: 1, marshmallow: 1 },
    badges: ['Тепле молоко', 'Пишна пінка', 'Маршмелоу'],
    specialTip: 'Ніжний напій без кави — улюблений для Марійки та маленьких звірят!',
    funFact: 'Тепле молоко з пухкою пінкою та ніжними зефірками нагадує м’яку літню хмаринку в чашці!',
    sampleDrink: {
      category: 'hot',
      ingredients: { warmMilk: 1, foam: 1, marshmallow: 1 },
    },
  },
  cocoa_marshmallow: {
    id: 'cocoa_marshmallow',
    name: 'Какао з маршмелоу',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { cocoa: 1, warmMilk: 1, marshmallow: 1 },
    badges: ['Какао', 'Тепле молоко', 'Маршмелоу'],
    funFact: 'Какао роблять із плодів шоколадного дерева, а теплі маршмелоу зверху стають ніжними, мов хмаринки.',
    sampleDrink: {
      category: 'hot',
      ingredients: { cocoa: 1, warmMilk: 1, marshmallow: 1 },
    },
  },
  hot_chocolate: {
    id: 'hot_chocolate',
    name: 'Гарячий шоколад',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { cocoa: 1, warmMilk: 1, foam: 1 },
    badges: ['Какао', 'Тепле молоко', 'Пишна пінка'],
    specialTip: 'Оксамитовий шоколадний напій із пишною молочною шапочкою — без кави!',
    funFact: 'Густий гарячий шоколад колись подавали лише на королівських святах, а тепер він зігріває кожного гостя «Мур-Лате»!',
    sampleDrink: {
      category: 'hot',
      ingredients: { cocoa: 1, warmMilk: 1, foam: 1 },
    },
  },
  cinnamon_cocoa: {
    id: 'cinnamon_cocoa',
    name: 'Пряне какао',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { cocoa: 1, warmMilk: 1, cinnamon: 1 },
    badges: ['Какао', 'Тепле молоко', 'Кориця'],
    specialTip: 'Зовсім без кави — тепле ароматне какао з корицею!',
    funFact: 'Какао з корицею пили ще стародавні мандрівники, щоб зігрітися й підняти настрій у прохолодні вечори!',
    sampleDrink: {
      category: 'hot',
      ingredients: { cocoa: 1, warmMilk: 1, cinnamon: 1 },
    },
  },
  matcha_latte: {
    id: 'matcha_latte',
    name: 'Матча-Лате',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: { matcha: 1, warmMilk: 1, foam: 1 },
    badges: ['Матча', 'Тепле молоко', 'Пишна пінка'],
    specialTip: 'Особливий відкривний рецепт із Магазину — ніжний смарагдово-зелений шар у чашці!',
    funFact: 'Матча — це подрібнене листя японського зеленого чаю. З молоком і пінкою воно має м’який вершковий смак!',
    unlockableId: 'matcha_latte',
    sampleDrink: {
      category: 'hot',
      ingredients: { matcha: 1, warmMilk: 1, foam: 1 },
    },
  },
  golden_cocoa: {
    id: 'golden_cocoa',
    name: 'Золоте какао «Мур-Лате»',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: {
      cocoa: 1,
      warmMilk: 1,
      foam: 1,
      cinnamon: 1,
      marshmallow: 1,
    },
    badges: [
      'Тепле молоко',
      'Какао',
      'Пишна пінка',
      'Кориця',
      'Маршмелоу',
    ],
    specialTip:
      'Легендарний рецепт засновника кав’ярні! Зовсім без кави — підходить навіть для Кошеняти Пуха й приносить +25 🐟!',
    funFact:
      'У старовинній книзі «Мур-Лате» записано: поєднання теплого какао, пухкої пінки, кориці й маршмелоу робить затишним навіть найсніжніший день!',
    storyUnlocked: true,
    sampleDrink: {
      category: 'hot',
      ingredients: {
        cocoa: 1,
        warmMilk: 1,
        foam: 1,
        cinnamon: 1,
        marshmallow: 1,
      },
    },
  },
  traveler_mocha: {
    id: 'traveler_mocha',
    name: 'Мокко мандрівника',
    bookTab: 'hot',
    category: 'hot',
    hotIngredients: {
      espresso: 1,
      cocoa: 1,
      warmMilk: 1,
      foam: 1,
    },
    badges: ['Еспресо', 'Какао', 'Тепле молоко', 'Пишна пінка'],
    specialTip:
      'Легендарний зігріваючий напій із далеких доріг Котика-мандрівника! Містить еспресо й приносить +25 🐟!',
    funFact:
      'Мокко поєднує бадьорий аромат кави та ніжність гарячого шоколаду — улюблений напій мандрівників після довгих прогулянок!',
    storyUnlocked: true,
    sampleDrink: {
      category: 'hot',
      ingredients: { espresso: 1, cocoa: 1, warmMilk: 1, foam: 1 },
    },
  },
  strawberry_milkshake: {
    id: 'strawberry_milkshake',
    name: 'Полуничний мілкшейк',
    bookTab: 'cold',
    category: 'milkshake',
    milkshakeIngredients: ['coldMilk', 'iceCream', 'strawberrySyrup'],
    needsWhippedCream: true,
    badges: [
      'Блендер: Холодне молоко',
      'Морозиво',
      'Полуничний сироп',
      'Збити!',
      'Зверху: Збиті вершки',
    ],
    specialTip: 'Змішай у блендері, натисни «Збити!», а потім прикрась збитими вершками.',
    funFact: 'Назва «мілкшейк» означає «збите молоко». Що густіше морозиво, то смачніший виходить коктейль!',
    sampleDrink: {
      category: 'milkshake',
      blenderIngredients: { coldMilk: 1, iceCream: 1, strawberrySyrup: 1 },
      whippedCream: true,
    },
  },
  vanilla_milkshake: {
    id: 'vanilla_milkshake',
    name: 'Ванільний пломбір-шейк',
    bookTab: 'cold',
    category: 'milkshake',
    milkshakeIngredients: ['coldMilk', 'iceCream'],
    needsWhippedCream: true,
    badges: [
      'Блендер: Холодне молоко',
      'Морозиво',
      'Збити!',
      'Зверху: Збиті вершки',
    ],
    specialTip: 'Класичний ніжний мілкшейк без сиропу — просто молоко, морозиво і хмаринка вершків!',
    funFact: 'Ванільний мілкшейк — найперший молочний коктейль у світі, який обожнюють і діти, і дорослі!',
    sampleDrink: {
      category: 'milkshake',
      blenderIngredients: { coldMilk: 1, iceCream: 1 },
      whippedCream: true,
    },
  },
  kids_mojito: {
    id: 'kids_mojito',
    name: 'Дитячий Мохіто',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: ['ice', 'mint', 'lemon', 'soda'],
    badges: ['Лід', 'М’ята', 'Лимон', 'Газована вода'],
    funFact: 'Свіжі листочки м’яти й бульбашки газованої води чудово освіжають навіть у найспекотніший день!',
    sampleDrink: {
      category: 'cocktail',
      ingredients: { ice: 1, mint: 1, lemon: 1, soda: 1 },
    },
  },
  sunrise: {
    id: 'sunrise',
    name: 'Коктейль «Санрайз»',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: ['ice', 'orangeJuice', 'strawberrySyrup'],
    badges: ['Лід', 'Апельсиновий сік', 'Полуничний сироп'],
    funFact: '«Санрайз» означає «схід сонця» — червоний сироп опускається на дно, створюючи яскравий світанок у келиху!',
    sampleDrink: {
      category: 'cocktail',
      ingredients: { ice: 1, orangeJuice: 1, strawberrySyrup: 1 },
    },
  },
  orange_lemonade: {
    id: 'orange_lemonade',
    name: 'Апельсиновий лимонад',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: ['ice', 'orangeJuice', 'lemon', 'soda'],
    badges: ['Лід', 'Апельсиновий сік', 'Лимон', 'Газована вода'],
    funFact: 'Іскристий цитрусовий лимонад із соковитим апельсином і лимоном заряджає сонячною енергією!',
    sampleDrink: {
      category: 'cocktail',
      ingredients: { ice: 1, orangeJuice: 1, lemon: 1, soda: 1 },
    },
  },
  berry_fizz: {
    id: 'berry_fizz',
    name: 'Полуничний лимонад',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: ['ice', 'strawberrySyrup', 'lemon', 'soda'],
    badges: ['Лід', 'Полуничний сироп', 'Лимон', 'Газована вода'],
    funFact: 'Рожевий бульбашковий лимонад із полуничним сиропом і лимончиком — справжнє літо в келиху!',
    sampleDrink: {
      category: 'cocktail',
      ingredients: { ice: 1, strawberrySyrup: 1, lemon: 1, soda: 1 },
    },
  },
  mint_orange_cooler: {
    id: 'mint_orange_cooler',
    name: 'М’ятний цитрус',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: ['ice', 'orangeJuice', 'mint'],
    badges: ['Лід', 'Апельсиновий сік', 'М’ята'],
    funFact: 'Свіжа м’ята робить солодкий апельсиновий сік особливо прохолодним — папужка Коко просто в захваті!',
    sampleDrink: {
      category: 'cocktail',
      ingredients: { ice: 1, orangeJuice: 1, mint: 1 },
    },
  },
  starlight_cocktail: {
    id: 'starlight_cocktail',
    name: 'Зоряний коктейль Луни',
    bookTab: 'cold',
    category: 'cocktail',
    cocktailIngredients: [
      'ice',
      'soda',
      'orangeJuice',
      'strawberrySyrup',
      'mint',
    ],
    badges: [
      'Лід',
      'Газована вода',
      'Апельсиновий сік',
      'Полуничний сироп',
      'М’ята',
    ],
    specialTip:
      'Легендарний коктейль Зоряної ночі Луни! Іскриться бульбашками, без кави й приносить +25 🐟!',
    funFact:
      'Лисичка Луна вигадала цей коктейль під час Зорепаду — бульбашки газованої води в яскравому сиропі мерехтять, мов маленькі зірочки в келиху!',
    storyUnlocked: true,
    sampleDrink: {
      category: 'cocktail',
      ingredients: {
        ice: 1,
        soda: 1,
        orangeJuice: 1,
        strawberrySyrup: 1,
        mint: 1,
      },
    },
  },
};

export interface PastryRecipe {
  id: PastryRecipeId;
  name: string;
  expected: PreparedPastry;
  badges: string[];
  funFact: string;
}

export const PASTRY_RECIPES: Record<PastryRecipeId, PastryRecipe> = {
  croissant: {
    id: 'croissant',
    name: 'Круасан',
    expected: { type: 'croissant', warmed: false },
    badges: ['Обрати Круасан'],
    funFact: 'Назва «круасан» французькою означає «півмісяць» — саме таку форму має ця листкова булочка!',
  },
  warm_croissant: {
    id: 'warm_croissant',
    name: 'Теплий круасан',
    expected: { type: 'croissant', warmed: true },
    badges: ['Обрати Круасан', 'Підігріти в пічці'],
    funFact: 'У теплій міні-пічці круасан стає рум’яним, хрустким і пахне вершковим маслом на всю кав’ярню!',
  },
  chocolate_cookie: {
    id: 'chocolate_cookie',
    name: 'Печиво з шоколадом',
    expected: { type: 'cookie' },
    badges: ['Обрати Печиво з шоколадом'],
    funFact: 'Шоколадне печиво винайшли майже випадково, коли шматочки шоколаду не розтанули в тісті, а залишились хрумкими!',
  },
  donut_pink: {
    id: 'donut_pink',
    name: 'Пончик із рожевою глазур’ю',
    expected: { type: 'donut', glaze: 'pink', sprinkles: false },
    badges: ['Обрати Пончик', 'Глазур: Рожева полунична'],
    funFact: 'Пончик має дірочку посередині, щоб тісто рівномірно пропікалося з усіх боків!',
  },
  donut_pink_sprinkles: {
    id: 'donut_pink_sprinkles',
    name: 'Пончик із рожевою глазур’ю та посипкою',
    expected: { type: 'donut', glaze: 'pink', sprinkles: true },
    badges: ['Обрати Пончик', 'Глазур: Рожева полунична', 'Кольорова посипка'],
    funFact: 'Різнокольорова посипка перетворює звичайний пончик на справжнє маленьке свято!',
  },
  donut_chocolate: {
    id: 'donut_chocolate',
    name: 'Пончик із шоколадною глазур’ю',
    expected: { type: 'donut', glaze: 'chocolate', sprinkles: false },
    badges: ['Обрати Пончик', 'Глазур: Шоколадна'],
    funFact: 'Шоколадна глазур чудово пасує до кави лате та ароматного американо.',
  },
  donut_chocolate_sprinkles: {
    id: 'donut_chocolate_sprinkles',
    name: 'Пончик із шоколадною глазур’ю та посипкою',
    expected: { type: 'donut', glaze: 'chocolate', sprinkles: true },
    badges: ['Обрати Пончик', 'Глазур: Шоколадна', 'Кольорова посипка'],
    funFact: 'Шоколад і веселка посипки — подвійна радість для ласунів!',
  },
  donut_caramel: {
    id: 'donut_caramel',
    name: 'Пончик із карамельною глазур’ю',
    expected: { type: 'donut', glaze: 'caramel', sprinkles: false },
    badges: ['Обрати Пончик', 'Глазур: Карамельна'],
    funFact: 'Тепла вершкова карамель робить пончик золотистим і особливо ароматним!',
  },
  donut_caramel_sprinkles: {
    id: 'donut_caramel_sprinkles',
    name: 'Пончик із карамельною глазур’ю та посипкою',
    expected: { type: 'donut', glaze: 'caramel', sprinkles: true },
    badges: ['Обрати Пончик', 'Глазур: Карамельна', 'Кольорова посипка'],
    funFact: 'Карамель і хрустка кольорова посипка — улюблений святковий десерт Єнотика Річі!',
  },
  waffle_honey: {
    id: 'waffle_honey',
    name: 'Медова бельгійська вафля',
    expected: { type: 'waffle', topping: 'honey' },
    badges: ['Обрати Вафлю', 'Полив: Золотий мед'],
    funFact: 'Бельгійські вафлі мають глибокі клітинки спеціально для того, щоб у них тримався ароматний мед!',
  },
  waffle_berry: {
    id: 'waffle_berry',
    name: 'Бельгійська вафля з полуницею',
    expected: { type: 'waffle', topping: 'berry' },
    badges: ['Обрати Вафлю', 'Полив: Полуничний джем'],
    funFact: 'Хрумка вафля з соковитим полуничним джемом — улюблені ласощі Анютки та Марійки!',
  },
  waffle_choco: {
    id: 'waffle_choco',
    name: 'Бельгійська вафля з шоколадом',
    expected: { type: 'waffle', topping: 'chocolate' },
    badges: ['Обрати Вафлю', 'Полив: Шоколадний соус'],
    funFact: 'Теплий шоколадний соус на хрусткій вафлі тане в роті — справжній затишок у «Мур-Лате»!',
  },
  carrot_cake: {
    id: 'carrot_cake',
    name: 'Морквяний кекс',
    expected: { type: 'carrot_cake' },
    badges: ['Обрати Морквяний кекс', 'Одразу готовий із кремовою шапочкою!'],
    funFact: 'Морквяний кекс із вершковим кремом виходить ніжним і солоденьким — Кролиця Мія просто в захваті від нього!',
  },
  pizza_margherita: {
    id: 'pizza_margherita',
    name: 'Піца «Маргарита»',
    expected: {
      type: 'pizza',
      toppings: ['cheese', 'tomato', 'basil'],
      baked: true,
    },
    badges: ['Міні-піца', 'Сир', 'Томати', 'Базилік', '🔥 Спекти в пічці'],
    funFact:
      'Класичну піцу «Маргарита» назвали на честь італійської королеви — її кольори (червоний, білий і зелений) повторюють прапор Італії!',
  },
  pizza_mushroom: {
    id: 'pizza_mushroom',
    name: 'Грибна піца «Лісова»',
    expected: {
      type: 'pizza',
      toppings: ['cheese', 'mushrooms', 'basil'],
      baked: true,
    },
    badges: ['Міні-піца', 'Сир', 'Грибочки', 'Базилік', '🔥 Спекти в пічці'],
    funFact:
      'Запашні печериці під розплавленим сиром і базиліком пахнуть справжньою теплою лісовою галявиною!',
  },
  pizza_hawaiian: {
    id: 'pizza_hawaiian',
    name: 'Піца «Гавайська»',
    expected: {
      type: 'pizza',
      toppings: ['cheese', 'pineapple', 'corn'],
      baked: true,
    },
    badges: ['Міні-піца', 'Сир', 'Ананас', 'Кукурудза', '🔥 Спекти в пічці'],
    funFact:
      'Солодкий золотистий ананас і кукурудза з тягучим сиром створюють сонячний тропічний настрій навіть узимку!',
  },
  pizza_cheese_corn: {
    id: 'pizza_cheese_corn',
    name: 'Піца «Сонячна сирна»',
    expected: {
      type: 'pizza',
      toppings: ['cheese', 'tomato', 'corn'],
      baked: true,
    },
    badges: ['Міні-піца', 'Сир', 'Томати', 'Кукурудза', '🔥 Спекти в пічці'],
    funFact:
      'Ніжна солодка кукурудза й соковиті томати під рум’яною сирною скоринкою — улюблений обід кошеняти Пуха!',
  },
  pizza_mur_late: {
    id: 'pizza_mur_late',
    name: 'Піца «Фірмова Мур-Лате»',
    expected: {
      type: 'pizza',
      toppings: ['cheese', 'tomato', 'mushrooms', 'basil', 'corn'],
      baked: true,
    },
    badges: [
      'Міні-піца',
      'Сир',
      'Томати',
      'Грибочки',
      'Базилік',
      'Кукурудза',
      '🔥 Спекти в пічці',
    ],
    funFact:
      'Секретна фірмова піца Марципана з п’ятьма ароматними начинками — справжній шедевр нашої міні-пічки!',
  },
};

export interface PizzaToppingMeta {
  id: PizzaToppingId;
  emoji: string;
  label: string;
  shortLabel: string;
  gradient: string;
  activeGradient: string;
  border: string;
  activeBorder: string;
  textColor: string;
}

export const PIZZA_TOPPINGS: PizzaToppingMeta[] = [
  {
    id: 'cheese',
    emoji: '🧀',
    label: 'Сир моцарела',
    shortLabel: 'Сир',
    gradient: 'linear-gradient(155deg, #FFFDF0 0%, #FBE7A8 100%)',
    activeGradient: 'linear-gradient(155deg, #FFEFA8 0%, #F5CC5F 100%)',
    border: '#B98C39',
    activeBorder: '#8E6214',
    textColor: '#5F3E09',
  },
  {
    id: 'tomato',
    emoji: '🍅',
    label: 'Томати',
    shortLabel: 'Томати',
    gradient: 'linear-gradient(155deg, #FFF3F1 0%, #FAD0C9 100%)',
    activeGradient: 'linear-gradient(155deg, #FFD4CC 0%, #F0988A 100%)',
    border: '#B86457',
    activeBorder: '#8D3628',
    textColor: '#692319',
  },
  {
    id: 'basil',
    emoji: '🌿',
    label: 'Базилік',
    shortLabel: 'Базилік',
    gradient: 'linear-gradient(155deg, #F1FAF2 0%, #CBE8D0 100%)',
    activeGradient: 'linear-gradient(155deg, #CBEFD1 0%, #8FD19B 100%)',
    border: '#5E996B',
    activeBorder: '#2D6C3E',
    textColor: '#1E4C2B',
  },
  {
    id: 'mushrooms',
    emoji: '🍄',
    label: 'Грибочки',
    shortLabel: 'Грибочки',
    gradient: 'linear-gradient(155deg, #FAF4ED 0%, #E7D4BF 100%)',
    activeGradient: 'linear-gradient(155deg, #EEDAC4 0%, #D1B08E 100%)',
    border: '#8F6A4A',
    activeBorder: '#634124',
    textColor: '#4B2E17',
  },
  {
    id: 'pineapple',
    emoji: '🍍',
    label: 'Ананас',
    shortLabel: 'Ананас',
    gradient: 'linear-gradient(155deg, #FFFBE9 0%, #FBE095 100%)',
    activeGradient: 'linear-gradient(155deg, #FFE999 0%, #F3BE4B 100%)',
    border: '#BE8B2D',
    activeBorder: '#8F6111',
    textColor: '#5B3A07',
  },
  {
    id: 'corn',
    emoji: '🌽',
    label: 'Кукурудза',
    shortLabel: 'Кукурудза',
    gradient: 'linear-gradient(155deg, #FFFCEB 0%, #F9E59A 100%)',
    activeGradient: 'linear-gradient(155deg, #FFF09F 0%, #ECC648 100%)',
    border: '#B89132',
    activeBorder: '#876312',
    textColor: '#5A3E0A',
  },
];

export const PIZZA_TOPPING_LABELS: Record<PizzaToppingId, string> = {
  cheese: 'Сир',
  tomato: 'Томати',
  basil: 'Базилік',
  mushrooms: 'Грибочки',
  pineapple: 'Ананас',
  corn: 'Кукурудза',
};

export function isPizzaRecipeId(id?: PastryRecipeId | null): boolean {
  return Boolean(id && id.startsWith('pizza_'));
}

export interface RecipeBookPastryCard {
  id: string;
  title: string;
  badges: string[];
  funFact: string;
  sample: PreparedPastry;
  unlockableId?: UnlockableRecipeId;
  isPizza?: boolean;
}

export const RECIPE_BOOK_PASTRY_CARDS: RecipeBookPastryCard[] = [
  {
    id: 'croissant_card',
    title: 'Круасан / Теплий круасан',
    badges: ['Круасан', 'Опція: Підігріти в пічці (2 сек)'],
    funFact:
      '«Круасан» французькою означає «півмісяць»! Якщо гість просить теплий круасан, обов’язково підігрій його в пічці.',
    sample: { type: 'croissant', warmed: true },
  },
  {
    id: 'cookie_card',
    title: 'Печиво з шоколадом',
    badges: ['Обрати Печиво з шоколадом', 'Одразу готове!'],
    funFact:
      'Це печиво з’явилося майже випадково: шматочки шоколаду не розтанули в духовці, а стали смачними крапельками!',
    sample: { type: 'cookie' },
  },
  {
    id: 'donut_pink_card',
    title: 'Пончик із рожевою глазур’ю',
    badges: ['Пончик', 'Рожева полунична глазур', 'За бажанням: Кольорова посипка'],
    funFact:
      'Дірочка в пончику потрібна, щоб він пропікався рівномірно. А полунична глазур із посипкою — улюблена для кошеняти Пуха!',
    sample: { type: 'donut', glaze: 'pink', sprinkles: true },
  },
  {
    id: 'donut_choco_card',
    title: 'Пончик із шоколадною глазур’ю',
    badges: ['Пончик', 'Шоколадна глазур', 'За бажанням: Кольорова посипка'],
    funFact:
      'Гладенька шоколадна глазур робить пончик особливо ніжним. Ведмедик Марсель просто обожнює його з лате!',
    sample: { type: 'donut', glaze: 'chocolate', sprinkles: false },
  },
  {
    id: 'donut_caramel_card',
    title: 'Пончик із карамельною глазур’ю',
    badges: ['Пончик', 'Карамельна глазур', 'За бажанням: Кольорова посипка'],
    funFact:
      'Бурштинова карамельна глазур пахне ірисками — Єнотик Річі та Папужка Коко просто в захваті!',
    sample: { type: 'donut', glaze: 'caramel', sprinkles: true },
  },
  {
    id: 'waffle_card',
    title: 'Бельгійська вафля (мед / полуниця / шоколад)',
    badges: ['Вафля', 'Полив: Мед, Полуниця або Шоколад'],
    funFact:
      'Пухка золотиста вафля з глибокими віконцями тримає кожну краплину меду, ягідного джему чи шоколаду!',
    sample: { type: 'waffle', topping: 'berry' },
  },
  {
    id: 'carrot_cake_card',
    title: 'Морквяний кекс',
    badges: ['Обрати Морквяний кекс', 'З ніжною кремовою шапочкою!'],
    funFact:
      'Солодка морква робить кекс надзвичайно м’яким і пухким. Особливий десерт із Магазину, який обожнює Кролиця Мія!',
    sample: { type: 'carrot_cake' },
    unlockableId: 'carrot_cake',
  },
  {
    id: 'pizza_margherita_card',
    title: 'Піца «Маргарита»',
    badges: ['Міні-піца', 'Сир', 'Томати', 'Базилік', '🔥 Спекти в пічці'],
    funFact: PASTRY_RECIPES.pizza_margherita.funFact,
    sample: PASTRY_RECIPES.pizza_margherita.expected,
    isPizza: true,
  },
  {
    id: 'pizza_mushroom_card',
    title: 'Грибна піца «Лісова»',
    badges: ['Міні-піца', 'Сир', 'Грибочки', 'Базилік', '🔥 Спекти в пічці'],
    funFact: PASTRY_RECIPES.pizza_mushroom.funFact,
    sample: PASTRY_RECIPES.pizza_mushroom.expected,
    isPizza: true,
  },
  {
    id: 'pizza_hawaiian_card',
    title: 'Піца «Гавайська»',
    badges: ['Міні-піца', 'Сир', 'Ананас', 'Кукурудза', '🔥 Спекти в пічці'],
    funFact: PASTRY_RECIPES.pizza_hawaiian.funFact,
    sample: PASTRY_RECIPES.pizza_hawaiian.expected,
    isPizza: true,
  },
  {
    id: 'pizza_cheese_corn_card',
    title: 'Піца «Сонячна сирна»',
    badges: ['Міні-піца', 'Сир', 'Томати', 'Кукурудза', '🔥 Спекти в пічці'],
    funFact: PASTRY_RECIPES.pizza_cheese_corn.funFact,
    sample: PASTRY_RECIPES.pizza_cheese_corn.expected,
    isPizza: true,
  },
  {
    id: 'pizza_mur_late_card',
    title: 'Піца «Фірмова Мур-Лате»',
    badges: [
      'Міні-піца',
      'Сир',
      'Томати',
      'Грибочки',
      'Базилік',
      'Кукурудза',
      '🔥 Спекти в пічці',
    ],
    funFact: PASTRY_RECIPES.pizza_mur_late.funFact,
    sample: PASTRY_RECIPES.pizza_mur_late.expected,
    isPizza: true,
  },
];

export function hasHotIngredients(
  ingredients: Partial<Record<HotIngredientId, number>>
): boolean {
  return Object.values(ingredients).some((v) => (v ?? 0) > 0);
}

export function hasTallIngredients(
  ingredients: Partial<Record<TallGlassIngredientId, number>>
): boolean {
  return Object.values(ingredients).some((v) => (v ?? 0) > 0);
}

export function hasBlenderIngredients(
  ingredients: Partial<Record<BlenderIngredientId, number>>
): boolean {
  return Object.values(ingredients).some((v) => (v ?? 0) > 0);
}

function matchPizzaRecipeName(toppings: PizzaToppingId[]): string | null {
  const actualSet = new Set(toppings);
  for (const recipe of Object.values(PASTRY_RECIPES)) {
    if (recipe.expected.type !== 'pizza') continue;
    const expectedToppings = recipe.expected.toppings;
    if (
      expectedToppings.length === actualSet.size &&
      expectedToppings.every((t) => actualSet.has(t))
    ) {
      return recipe.name;
    }
  }
  return null;
}

export function describePreparedPastry(pastry: PreparedPastry): string {
  if (pastry.type === 'croissant') {
    return pastry.warmed ? 'Теплий круасан' : 'Круасан';
  }
  if (pastry.type === 'cookie') {
    return 'Печиво з шоколадом';
  }
  if (pastry.type === 'carrot_cake') {
    return 'Морквяний кекс';
  }
  if (pastry.type === 'waffle') {
    if (pastry.topping === 'honey') return 'Медова бельгійська вафля';
    if (pastry.topping === 'berry') return 'Бельгійська вафля з полуницею';
    return 'Бельгійська вафля з шоколадом';
  }
  if (pastry.type === 'pizza') {
    const matched = matchPizzaRecipeName(pastry.toppings);
    if (matched) {
      return pastry.baked ? matched : `${matched} (не спечена)`;
    }
    if (pastry.toppings.length === 0) {
      return pastry.baked ? 'Корж для піци (спечений)' : 'Основа для піци';
    }
    const labels = pastry.toppings.map((t) => PIZZA_TOPPING_LABELS[t]).join(', ');
    return pastry.baked ? `Піца: ${labels}` : `Піца (${labels}, сира)`;
  }
  if (pastry.glaze === 'none') {
    return pastry.sprinkles ? 'Пончик із посипкою' : 'Пончик без глазурі';
  }
  const glazeLabel =
    pastry.glaze === 'pink'
      ? 'рожевою глазур’ю'
      : pastry.glaze === 'caramel'
        ? 'карамельною глазур’ю'
        : 'шоколадною глазур’ю';
  return pastry.sprinkles
    ? `Пончик із ${glazeLabel} та посипкою`
    : `Пончик із ${glazeLabel}`;
}

export function shortTrayPastryLabel(pastry: PreparedPastry): string {
  if (pastry.type === 'croissant') {
    return pastry.warmed ? 'Теплий круасан' : 'Круасан';
  }
  if (pastry.type === 'cookie') {
    return 'Печиво';
  }
  if (pastry.type === 'carrot_cake') {
    return 'Морквяний кекс';
  }
  if (pastry.type === 'waffle') {
    if (pastry.topping === 'honey') return 'Вафля (мед)';
    if (pastry.topping === 'berry') return 'Вафля 🍓';
    return 'Вафля 🍫';
  }
  if (pastry.type === 'pizza') {
    return pastry.baked ? 'Піца 🔥' : 'Піца (сира)';
  }
  if (pastry.glaze === 'none') {
    return pastry.sprinkles ? 'Пончик ✨' : 'Пончик';
  }
  const glazeShort =
    pastry.glaze === 'pink'
      ? 'рожев.'
      : pastry.glaze === 'caramel'
        ? 'карам.'
        : 'шокол.';
  return pastry.sprinkles
    ? `Пончик (${glazeShort} ✨)`
    : `Пончик (${glazeShort})`;
}

export function describePreparedDrink(drink: PreparedDrink): string {
  if (drink.category === 'milkshake') {
    return drink.whippedCream ? 'Мілкшейк із вершками' : 'Мілкшейк';
  }
  if (drink.category === 'cocktail') {
    return 'Холодний коктейль';
  }
  return 'Гарячий напій';
}

export function canDoLatteArt(
  ingredients: Partial<Record<HotIngredientId, number>>
): boolean {
  const hasFoam = (ingredients.foam ?? 0) > 0;
  const hasWarmMilk = (ingredients.warmMilk ?? 0) > 0;
  const hasCocoa = (ingredients.cocoa ?? 0) > 0;
  const hasEspresso = (ingredients.espresso ?? 0) > 0;
  const hasMatcha = (ingredients.matcha ?? 0) > 0;
  return (
    hasFoam ||
    (hasWarmMilk && (hasCocoa || hasEspresso || hasMatcha))
  );
}

export function secretDrinkHasEspresso(secret: SecretDrinkRecipe): boolean {
  return (
    secret.category === 'hot' && (secret.hotIngredients?.espresso ?? 0) > 0
  );
}

/** Checks any caffeinated hot ingredient (espresso OR matcha) — cocoa stays kid-friendly */
export function secretDrinkHasCaffeine(secret: SecretDrinkRecipe): boolean {
  return (
    secret.category === 'hot' &&
    ((secret.hotIngredients?.espresso ?? 0) > 0 ||
      (secret.hotIngredients?.matcha ?? 0) > 0)
  );
}

export function secretDrinkToBadges(secret: SecretDrinkRecipe): string[] {
  if (secret.category === 'hot') {
    const badges: string[] = [];
    for (const [id, count] of Object.entries(secret.hotIngredients ?? {}) as [
      HotIngredientId,
      number,
    ][]) {
      if (count > 0) {
        badges.push(
          count > 1
            ? `${count}× ${HOT_INGREDIENT_LABELS[id]}`
            : HOT_INGREDIENT_LABELS[id]
        );
      }
    }
    return badges;
  }
  if (secret.category === 'cocktail') {
    return (secret.cocktailIngredients ?? []).map(
      (id) => TALL_INGREDIENT_LABELS[id]
    );
  }
  const list = (secret.milkshakeIngredients ?? []).map(
    (id) => BLENDER_INGREDIENT_LABELS[id]
  );
  list.push('Збити в блендері!');
  if (secret.needsWhippedCream) {
    list.push('Зверху: Збиті вершки');
  }
  return list;
}

export function secretDrinkToSample(secret: SecretDrinkRecipe): PreparedDrink {
  if (secret.category === 'hot') {
    return {
      category: 'hot',
      ingredients: { ...(secret.hotIngredients ?? {}) },
    };
  }
  if (secret.category === 'cocktail') {
    const map: Partial<Record<TallGlassIngredientId, number>> = {};
    for (const id of secret.cocktailIngredients ?? []) {
      map[id] = 1;
    }
    return { category: 'cocktail', ingredients: map };
  }
  const map: Partial<Record<BlenderIngredientId, number>> = {};
  for (const id of secret.milkshakeIngredients ?? []) {
    map[id] = 1;
  }
  return {
    category: 'milkshake',
    blenderIngredients: map,
    whippedCream: Boolean(secret.needsWhippedCream),
  };
}

export function getOrderDrinkName(order: Order): string {
  if (order.isTravelerGuest || order.drinkId === 'traveler_any') {
    if (order.travelerWishCategory === 'cold') return 'Будь-який коктейль';
    if (order.travelerWishCategory === 'pastry') return 'Будь-який смаколик';
    return 'Будь-який теплий напій';
  }
  if (order.drinkId === 'secret_daily' && order.secretDrink) {
    return order.secretDrink.name;
  }
  if (order.drinkId !== 'secret_daily') {
    return DRINK_RECIPES[order.drinkId].name;
  }
  return 'Секретний напій дня';
}

export function getOrderDrinkTab(order: Order): 'hot' | 'cold' {
  if (order.isTravelerGuest || order.drinkId === 'traveler_any') {
    return order.travelerWishCategory === 'cold' ? 'cold' : 'hot';
  }
  if (order.drinkId === 'secret_daily' && order.secretDrink) {
    return order.secretDrink.category === 'hot' ? 'hot' : 'cold';
  }
  if (order.drinkId !== 'secret_daily') {
    return DRINK_RECIPES[order.drinkId].bookTab;
  }
  return 'hot';
}

export function shortTrayDrinkLabel(drink: PreparedDrink): string {
  if (drink.takeaway) {
    return drink.category === 'hot' ? 'Із собою ☕' : 'Із собою 🍹';
  }
  if (drink.category === 'milkshake') {
    return drink.whippedCream ? 'Мілкшейк ✨' : 'Мілкшейк';
  }
  if (drink.category === 'cocktail') {
    return 'Коктейль';
  }
  return drink.latteArtDataUrl ? 'Напій + арт 🎨' : 'Гарячий напій';
}

function validateAgainstSpec(
  prepared: PreparedDrink | null,
  spec: {
    name: string;
    category: 'hot' | 'cocktail' | 'milkshake';
    hotIngredients?: Partial<Record<HotIngredientId, number>>;
    cocktailIngredients?: TallGlassIngredientId[];
    milkshakeIngredients?: BlenderIngredientId[];
    needsWhippedCream?: boolean;
    isBabyccino?: boolean;
  },
  guestId: Order['guestId']
): ValidationResult {
  // Special kid-safety rule: Puff & little sister Mariyka cannot have espresso or matcha!
  if (
    (guestId === 'puh' || guestId === 'mariyka') &&
    prepared?.category === 'hot' &&
    ((prepared.ingredients.espresso ?? 0) > 0 ||
      (prepared.ingredients.matcha ?? 0) > 0)
  ) {
    const isMatcha =
      (prepared.ingredients.matcha ?? 0) > 0 &&
      !(prepared.ingredients.espresso ?? 0);
    return {
      ok: false,
      isPuhCoffeeReject: true,
      feedback:
        guestId === 'mariyka'
          ? 'Хі-хі, я ще маленька — каву мені не можна! Приготуй краще какао, молочко чи коктейль!'
          : isMatcha
            ? 'Няв! Мені мама міцний зелений чай матча ще не дозволяє!'
            : 'Няв! Мені мама каву ще не дозволяє!',
    };
  }

  if (!prepared) {
    return {
      ok: false,
      feedback: `Ой, на таці ще немає напою! Я чекаю на «${spec.name}».`,
    };
  }

  if (spec.category === 'hot') {
    if (prepared.category !== 'hot') {
      return {
        ok: false,
        feedback: `Мені хотілося гарячого напою «${spec.name}» зі станції «Кава та какао»!`,
      };
    }

    const expectedMap = spec.hotIngredients ?? {};
    const actualMap = prepared.ingredients;

    for (const [key, needCount] of Object.entries(expectedMap) as [
      HotIngredientId,
      number,
    ][]) {
      const gotCount = actualMap[key] ?? 0;
      if (gotCount < needCount) {
        if (key === 'warmMilk' && needCount === 2 && gotCount === 1) {
          return {
            ok: false,
            feedback:
              'Мур, для цього напою потрібно вдвічі більше теплого молока (додай його ще раз)!',
          };
        }
        return {
          ok: false,
          feedback: `Здається, тут бракує інгредієнта «${HOT_INGREDIENT_LABELS[key]}» — зазирни в Книгу рецептів!`,
        };
      }
      if (gotCount > needCount) {
        if (key === 'warmMilk' && needCount === 1 && gotCount === 2) {
          return {
            ok: false,
            feedback: `Ой, для «${spec.name}» потрібна лише одна порція теплого молока, а не дві!`,
          };
        }
        return {
          ok: false,
          feedback: `Ой, тут забагато «${HOT_INGREDIENT_LABELS[key]}» для «${spec.name}»!`,
        };
      }
    }

    for (const [key, gotCount] of Object.entries(actualMap) as [
      HotIngredientId,
      number,
    ][]) {
      if ((gotCount ?? 0) > 0 && !(expectedMap[key] ?? 0)) {
        if (key === 'espresso' && spec.isBabyccino) {
          return {
            ok: false,
            feedback:
              'Бебічино готується зовсім без еспресо — тільки молоко, пінка й кориця!',
          };
        }
        return {
          ok: false,
          feedback: `Ой, у «${spec.name}» зайвий інгредієнт — «${HOT_INGREDIENT_LABELS[key]}»! Зазирни в Книгу рецептів.`,
        };
      }
    }

    return { ok: true, feedback: '' };
  }

  if (spec.category === 'cocktail') {
    if (prepared.category !== 'cocktail') {
      return {
        ok: false,
        feedback: `Я замовив освіжаючий «${spec.name}» у високому келиху на вкладці «Дитячі коктейлі»!`,
      };
    }

    const expectedList = spec.cocktailIngredients ?? [];
    const expectedSet = new Set<TallGlassIngredientId>(expectedList);
    const actualMap = prepared.ingredients;

    for (const key of expectedList) {
      if ((actualMap[key] ?? 0) < 1) {
        return {
          ok: false,
          feedback: `У «${spec.name}» бракує інгредієнта «${TALL_INGREDIENT_LABELS[key]}» — перевір Книгу рецептів!`,
        };
      }
    }

    for (const [key, gotCount] of Object.entries(actualMap) as [
      TallGlassIngredientId,
      number,
    ][]) {
      if ((gotCount ?? 0) > 0 && !expectedSet.has(key)) {
        return {
          ok: false,
          feedback: `Ой, у «${spec.name}» не треба додавати «${TALL_INGREDIENT_LABELS[key]}»!`,
        };
      }
    }

    return { ok: true, feedback: '' };
  }

  // Milkshake
  if (prepared.category !== 'milkshake') {
    return {
      ok: false,
      feedback: `Для «${spec.name}» треба змішати інгредієнти в блендері й натиснути «Збити!»`,
    };
  }

  const expectedBlender = spec.milkshakeIngredients ?? [];
  const expectedSet = new Set<BlenderIngredientId>(expectedBlender);
  for (const key of expectedBlender) {
    if ((prepared.blenderIngredients[key] ?? 0) < 1) {
      return {
        ok: false,
        feedback: `У «${spec.name}» бракує інгредієнта «${BLENDER_INGREDIENT_LABELS[key]}» — зазирни в Книгу рецептів!`,
      };
    }
  }
  for (const [key, gotCount] of Object.entries(prepared.blenderIngredients) as [
    BlenderIngredientId,
    number,
  ][]) {
    if ((gotCount ?? 0) > 0 && !expectedSet.has(key)) {
      return {
        ok: false,
        feedback: `Ой, у «${spec.name}» зайвий інгредієнт — «${BLENDER_INGREDIENT_LABELS[key]}»!`,
      };
    }
  }

  if (spec.needsWhippedCream && !prepared.whippedCream) {
    return {
      ok: false,
      feedback: `Ммм, пахне смачно, але бракує «Збитих вершків» зверху на «${spec.name}»!`,
    };
  }
  if (!spec.needsWhippedCream && prepared.whippedCream) {
    return {
      ok: false,
      feedback: `Ой, у рецепті «${spec.name}» немає збитих вершків — прибери їх!`,
    };
  }

  return { ok: true, feedback: '' };
}

function validateDrink(
  prepared: PreparedDrink | null,
  order: Order
): ValidationResult {
  if (order.drinkId === 'traveler_any') {
    return { ok: true, feedback: '' };
  }
  if (order.drinkId === 'secret_daily' && order.secretDrink) {
    return validateAgainstSpec(prepared, order.secretDrink, order.guestId);
  }
  const recipe =
    DRINK_RECIPES[
      order.drinkId === 'secret_daily' ? 'cocoa_marshmallow' : order.drinkId
    ];
  return validateAgainstSpec(
    prepared,
    {
      name: recipe.name,
      category: recipe.category,
      hotIngredients: recipe.hotIngredients,
      cocktailIngredients: recipe.cocktailIngredients,
      milkshakeIngredients: recipe.milkshakeIngredients,
      needsWhippedCream: recipe.needsWhippedCream,
      isBabyccino: recipe.id === 'babyccino',
    },
    order.guestId
  );
}

function validatePastry(
  prepared: PreparedPastry | null,
  expectedId: PastryRecipeId
): ValidationResult {
  const recipe = PASTRY_RECIPES[expectedId];
  const expected = recipe.expected;

  if (!prepared) {
    return {
      ok: false,
      feedback: `Напій чудовий, але на таці бракує випічки: «${recipe.name}»!`,
    };
  }

  if (prepared.type !== expected.type) {
    return {
      ok: false,
      feedback: `Ой, я замовляв інший смаколик — «${recipe.name}»! Зазирни на вкладку «Випічка».`,
    };
  }

  if (expected.type === 'croissant' && prepared.type === 'croissant') {
    if (expected.warmed && !prepared.warmed) {
      return {
        ok: false,
        feedback: 'Ой, круасан ще холодний — підігрій його в міні-пічці!',
      };
    }
    if (!expected.warmed && prepared.warmed) {
      return {
        ok: false,
        feedback: 'Ой, цього разу я хотів звичайний круасан, не підігрітий!',
      };
    }
    return { ok: true, feedback: '' };
  }

  if (expected.type === 'donut' && prepared.type === 'donut') {
    const glazeNameAcc =
      expected.glaze === 'pink'
        ? 'рожеву полуничну'
        : expected.glaze === 'caramel'
          ? 'карамельну'
          : 'шоколадну';
    const glazeNameIns =
      expected.glaze === 'pink'
        ? 'рожевою полуничною'
        : expected.glaze === 'caramel'
          ? 'карамельною'
          : 'шоколадною';
    if (prepared.glaze === 'none') {
      return {
        ok: false,
        feedback: `Ой, пончик без глазурі! Додай ${glazeNameAcc} глазур!`,
      };
    }
    if (prepared.glaze !== expected.glaze) {
      return {
        ok: false,
        feedback: `Мені хотілося пончик із ${glazeNameIns} глазур’ю!`,
      };
    }
    if (expected.sprinkles && !prepared.sprinkles) {
      return {
        ok: false,
        feedback: 'Глазур ідеальна, але ще бракує кольорової посипки на пончику!',
      };
    }
    if (!expected.sprinkles && prepared.sprinkles) {
      return {
        ok: false,
        feedback: 'Ой, я просив пончик без кольорової посипки — прибери посипку на вкладці «Випічка»!',
      };
    }
    return { ok: true, feedback: '' };
  }

  if (expected.type === 'waffle' && prepared.type === 'waffle') {
    if (prepared.topping !== expected.topping) {
      const wantTopping =
        expected.topping === 'honey'
          ? 'золотим медом'
          : expected.topping === 'berry'
            ? 'полуничним джемом'
            : 'шоколадним соусом';
      return {
        ok: false,
        feedback: `Ой, мені хотілося бельгійську вафлю з ${wantTopping}!`,
      };
    }
    return { ok: true, feedback: '' };
  }

  if (expected.type === 'pizza' && prepared.type === 'pizza') {
    const actualSet = new Set(prepared.toppings);
    const expectedSet = new Set(expected.toppings);

    for (const topping of expected.toppings) {
      if (!actualSet.has(topping)) {
        return {
          ok: false,
          feedback: `У «${recipe.name}» бракує начинки «${PIZZA_TOPPING_LABELS[topping]}» — зазирни в Книгу рецептів!`,
        };
      }
    }

    for (const topping of prepared.toppings) {
      if (!expectedSet.has(topping)) {
        return {
          ok: false,
          feedback: `Ой, у «${recipe.name}» зайва начинка — «${PIZZA_TOPPING_LABELS[topping]}»! Прибери її на вкладці «Випічка».`,
        };
      }
    }

    if (expected.baked && !prepared.baked) {
      return {
        ok: false,
        feedback: `Начинки для «${recipe.name}» ідеальні, але піцу ще треба спекти в міні-пічці!`,
      };
    }

    return { ok: true, feedback: '' };
  }

  return { ok: true, feedback: '' };
}

export function validateOrder(
  order: Order,
  trayDrink: PreparedDrink | null,
  trayPastry: PreparedPastry | null
): ValidationResult {
  // Special Traveler Cat: kindness mechanic — accepts ANY drink or pastry on the tray!
  if (order.isTravelerGuest || order.drinkId === 'traveler_any') {
    if (!trayDrink && !trayPastry) {
      return {
        ok: false,
        feedback:
          'Поклади на тацю будь-який напій або смаколик — Котик-мандрівник буде щасливий пригоститися!',
      };
    }
    return { ok: true, feedback: '' };
  }

  // Check Puff's & little sister Mariyka's caffeine Easter Egg (espresso or matcha) immediately
  if (
    (order.guestId === 'puh' || order.guestId === 'mariyka') &&
    trayDrink?.category === 'hot' &&
    ((trayDrink.ingredients.espresso ?? 0) > 0 ||
      (trayDrink.ingredients.matcha ?? 0) > 0)
  ) {
    const isMatcha =
      (trayDrink.ingredients.matcha ?? 0) > 0 &&
      !(trayDrink.ingredients.espresso ?? 0);
    return {
      ok: false,
      isPuhCoffeeReject: true,
      feedback:
        order.guestId === 'mariyka'
          ? 'Хі-хі, я ще маленька — каву мені не можна! Приготуй краще какао, молочко чи коктейль!'
          : isMatcha
            ? 'Няв! Мені мама міцний зелений чай матча ще не дозволяє!'
            : 'Няв! Мені мама каву ще не дозволяє!',
    };
  }

  if (!trayDrink && !trayPastry) {
    return {
      ok: false,
      feedback: 'Таця ще порожня! Приготуй замовлення й натисни «На тацю».',
    };
  }

  const drinkRes = validateDrink(trayDrink, order);
  if (!drinkRes.ok) {
    return drinkRes;
  }

  if (order.serviceMode === 'takeaway' && trayDrink && !trayDrink.takeaway) {
    return {
      ok: false,
      feedback:
        'Я дуже поспішаю — спакуй, будь ласка, цей напій у стаканчик «Із собою» зі стікером!',
    };
  }

  if (order.pastryId) {
    const pastryRes = validatePastry(trayPastry, order.pastryId);
    if (!pastryRes.ok) {
      return pastryRes;
    }
  } else if (trayPastry) {
    return {
      ok: false,
      feedback:
        'Ой, дякую за смаколик, але сьогодні я замовляв лише напій! Прибери випічку з таці.',
    };
  }

  return { ok: true, feedback: '' };
}
