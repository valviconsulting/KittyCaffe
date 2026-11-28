import type {
  DrinkRecipeId,
  ExpeditionDay2ChoiceId,
  ExpeditionStoryRole,
  PastryRecipeId,
  TravelerRouteId,
} from '../types/game';

export const EXPEDITION_FINALE_BONUS_COINS = 55;
export const EXPEDITION_STORY_DAYS = 3;

export interface TravelerRouteMeta {
  id: TravelerRouteId;
  icon: string;
  title: string;
  shortTitle: string;
  tagline: string;
  packDrinkId: DrinkRecipeId;
  packPastryId: PastryRecipeId;
  packSummary: string;
  cardBg: string;
  cardBorder: string;
  accentColor: string;
  day1Greeting: string;
  day2PostcardIntro: string;
  day3ReturnStory: string;
  postcardTitle: string;
  postcardMessage: string;
}

export const TRAVELER_ROUTE_ORDER: TravelerRouteId[] = [
  'mint_valley',
  'choco_hills',
  'pine_bay',
];

export const TRAVELER_ROUTES: Record<TravelerRouteId, TravelerRouteMeta> = {
  mint_valley: {
    id: 'mint_valley',
    icon: '🌿',
    title: 'М’ятна долина',
    shortTitle: 'М’ятна долина',
    tagline: 'Кришталеві струмки, ранкова роса й ароматні м’ятні галявини!',
    packDrinkId: 'kids_mojito',
    packPastryId: 'chocolate_cookie',
    packSummary: 'Дитячий Мохіто (із собою) + Печиво з шоколадом',
    cardBg: 'linear-gradient(155deg, #EFFAF2 0%, #D4EEDF 100%)',
    cardBorder: '#69A47D',
    accentColor: '#3E8458',
    day1Greeting:
      'Я вирушаю в «М’ятну долину»! Збери мені, будь ласка, дорожній пакунок: «Дитячий Мохіто» із собою та «Печиво з шоколадом» — і напиши тепле побажання в дорогу!',
    day2PostcardIntro:
      'Мур-новина! Сорока принесла листівку від Котика-мандрівника з «М’ятної долини» — він пише, що біля струмків пахне свіжою м’ятою, а твій дорожній пакунок додав йому сил!',
    day3ReturnStory:
      'Я повернувся з «М’ятної долини»! Там співали струмки й танцювали світлячки, а на вершині долини я записав старовинний зігріваючий рецепт!',
    postcardTitle: '🌿 Листівка з М’ятної долини',
    postcardMessage:
      'Серед смарагдових струмків і м’ятного вітерцю Котик-мандрівник відкрив новий маршрут і привіз у «Мур-Лате» рецепт запашного «Мокко мандрівника»!',
  },
  choco_hills: {
    id: 'choco_hills',
    icon: '🍫',
    title: 'Шоколадні пагорби',
    shortTitle: 'Шоколадні пагорби',
    tagline: 'Теплі вітри з ароматом какао, затишні гірські стежки й вогники!',
    packDrinkId: 'cocoa_marshmallow',
    packPastryId: 'donut_chocolate',
    packSummary: 'Какао з маршмелоу (із собою) + Шоколадний пончик',
    cardBg: 'linear-gradient(155deg, #FBF2E6 0%, #EBD3BA 100%)',
    cardBorder: '#B07B4E',
    accentColor: '#8B542B',
    day1Greeting:
      'Вирушаю до «Шоколадних пагорбів»! Збери мені в наплічник «Какао з маршмелоу» із собою та «Пончик із шоколадною глазур’ю» — із теплим побажанням на стаканчику!',
    day2PostcardIntro:
      'Мур-новина! Щойно прилетіла пахуча листівка від Котика-мандрівника із «Шоколадних пагорбів» — каже, твоє какао зігріло його на самому перевалі!',
    day3ReturnStory:
      'Я повернувся із «Шоколадних пагорбів»! Там над туманом пливли золоті хмари, а старий пекар поділився зі мною секретом мандрівного напою!',
    postcardTitle: '🍫 Листівка із Шоколадних пагорбів',
    postcardMessage:
      'На теплих схилах Шоколадних пагорбів Котик-мандрівник зібрав ароматні історії й привіз друзям рецепт «Мокко мандрівника»!',
  },
  pine_bay: {
    id: 'pine_bay',
    icon: '🌲',
    title: 'Соснова бухта',
    shortTitle: 'Соснова бухта',
    tagline: 'Тихий шум хвиль, золоті шишки, маяк і затишний морський вітерець!',
    packDrinkId: 'cappuccino_cinnamon',
    packPastryId: 'warm_croissant',
    packSummary: 'Капучино з корицею (із собою) + Теплий круасан',
    cardBg: 'linear-gradient(155deg, #EEF6FA 0%, #D2E7F2 100%)',
    cardBorder: '#6D9BB8',
    accentColor: '#3A6F8F',
    day1Greeting:
      'Мій компас веде до «Соснової бухти» біля старого маяка! Зроби мені в дорогу «Капучино з корицею» із собою та «Теплий круасан» із побажанням на стаканчику!',
    day2PostcardIntro:
      'Мур-новина! Прийшла листівка з «Соснової бухти» — Котик-мандрівник милувався маяком і дякував за теплий круасан та духмяне капучино!',
    day3ReturnStory:
      'Я повернувся із «Соснової бухти»! Біля маяка я слухав шум моря, знайшов щасливий мушлевий талісман і привіз новий зігріваючий рецепт!',
    postcardTitle: '🌲 Листівка із Соснової бухти',
    postcardMessage:
      'Під світлом тихого маяка в Сосновій бухті Котик-мандрівник загадав бажання для друзів і привіз у «Мур-Лате» легендарний «Мокко мандрівника»!',
  },
};

export interface ExpeditionDialogueChoice {
  id: ExpeditionDay2ChoiceId;
  emoji: string;
  label: string;
  guestReply: string;
  welcomeCallback: string;
  commemorativeLabel: string;
}

export const EXPEDITION_DAY2_CHOICES: ExpeditionDialogueChoice[] = [
  {
    id: 'story_evening',
    emoji: '🎶',
    label: 'Вечір історій під музику!',
    guestReply:
      'Муррр, геніально! Завтра ввімкнемо музичну скриньку й слухатимемо його розповіді! А поки зроби мені «Капучино» та «Теплий круасан», поки я перечитаю листівку!',
    welcomeCallback: 'вечір історій під затишну музику',
    commemorativeLabel: 'вечір історій під музику',
  },
  {
    id: 'pastry_feast',
    emoji: '🥐',
    label: 'Святковий стіл із випічкою!',
    guestReply:
      'Ох, аж вуса затремтіли! Мандрівник після довгої дороги точно оцінить гору свіжої випічки! Приготуй мені зараз «Капучино» й «Теплий круасан» на репетицію!',
    welcomeCallback: 'святковий стіл із запашною випічкою',
    commemorativeLabel: 'святковий стіл із випічкою',
  },
  {
    id: 'art_gallery',
    emoji: '🎨',
    label: 'Виставку листівок із мандрів!',
    guestReply:
      'Яка чарівна ідея — прикрасимо стіни листівками з його подорожей! Зроби мені «Капучино» й «Теплий круасан», поки я готую стрічки для виставки!',
    welcomeCallback: 'затишну виставку листівок із мандрів',
    commemorativeLabel: 'виставку листівок із мандрів',
  },
];

export const VALID_EXPEDITION_ROLES: ExpeditionStoryRole[] = [
  'expedition_day1_pack',
  'expedition_day2_postcard',
  'expedition_day3_return',
];

export const VALID_EXPEDITION_DAY2_CHOICES: ExpeditionDay2ChoiceId[] = [
  'story_evening',
  'pastry_feast',
  'art_gallery',
];

export function getExpeditionDay2ChoiceMeta(
  choice: ExpeditionDay2ChoiceId | null
): ExpeditionDialogueChoice | null {
  if (!choice) return null;
  return EXPEDITION_DAY2_CHOICES.find((c) => c.id === choice) ?? null;
}

export function getExpeditionGreeting(
  role: ExpeditionStoryRole,
  route: TravelerRouteId,
  day2Choice: ExpeditionDay2ChoiceId | null,
  travelWishText: string | null
): string {
  const routeMeta = TRAVELER_ROUTES[route];

  if (role === 'expedition_day1_pack') {
    return routeMeta.day1Greeting;
  }

  if (role === 'expedition_day2_postcard') {
    const picked = getExpeditionDay2ChoiceMeta(day2Choice);
    if (picked) return picked.guestReply;
    const wishNote = travelWishText
      ? ` Особливо йому сподобалося твоє побажання «${travelWishText}»!`
      : '';
    return `${routeMeta.day2PostcardIntro}${wishNote} Як зустрінемо Мандрівника завтра?`;
  }

  // expedition_day3_return
  const picked = getExpeditionDay2ChoiceMeta(day2Choice);
  const welcomeRef = picked
    ? ` А який чудовий сюрприз — ${picked.welcomeCallback}!`
    : '';
  const wishRef = travelWishText
    ? ` Твоє «${travelWishText}» зігрівало мене всю дорогу!`
    : '';
  return `${routeMeta.day3ReturnStory}${wishRef}${welcomeRef} Приготуєш мені на честь повернення легендарне «Мокко мандрівника» (Еспресо + Какао + Тепле молоко + Пишна пінка)?`;
}

export function getExpeditionPraise(
  role: ExpeditionStoryRole,
  route: TravelerRouteId
): string {
  const routeMeta = TRAVELER_ROUTES[route];
  if (role === 'expedition_day1_pack') {
    return `Щиро дякую за дорожній пакунок! Рушаю в «${routeMeta.title}» — завтра надішлю вам теплу листівку з дороги!`;
  }
  if (role === 'expedition_day2_postcard') {
    return `Чудово! Усе готово до зустрічі — завтра Котик-мандрівник повернеться з «${routeMeta.title}» із великим сюрпризом!`;
  }
  return `НЕЙМОВІРНО!! «Мокко мандрівника» зігріває до самих вушок! Дарую тобі свій латунний компас, листівку з «${routeMeta.title}» і +55 🐟!`;
}

export const EXPEDITION_EVENING_NOTES = {
  day1: (route: TravelerRouteId) =>
    `Експедиція (День 1/3): ми зібрали дорожній пакунок, і Котик-мандрівник вирушив у «${TRAVELER_ROUTES[route].title}»!`,
  day2: (route: TravelerRouteId) =>
    `Експедиція (День 2/3): Персик приніс листівку з «${TRAVELER_ROUTES[route].title}»! Завтра Мандрівник повертається додому!`,
  day3Solved: (route: TravelerRouteId) =>
    TRAVELER_ROUTES[route].postcardMessage,
};
