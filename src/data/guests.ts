import {
  BIRTHDAY_THEMES,
  resolveBirthdayPastry,
} from './birthdayStory.ts';
import {
  GUEST_GREETING_POOLS,
  GUEST_PRAISE_POOLS,
  LATTE_ART_MILK_SUFFIXES,
  LATTE_ART_SUFFIXES,
  PIZZA_ORDER_TEMPLATES,
  TAKEAWAY_COMBO_TEMPLATES,
  TAKEAWAY_SINGLE_TEMPLATES,
  WAFFLE_ORDER_TEMPLATES,
  WEATHER_MOOD_OPENERS,
  pickVariedLine,
} from './dialogues.ts';
import { FRIENDSHIP_MOMENTS } from './livingFriendship.ts';
import {
  getMysteryGreeting,
  getMysteryPraise,
} from './recipeMystery.ts';
import {
  getStarlightGreeting,
  getStarlightPraise,
} from './starlightStory.ts';
import {
  PASTRY_RECIPES,
  isPizzaRecipeId,
} from './recipes.ts';
import {
  TRAVELER_ROUTES,
  getExpeditionGreeting,
  getExpeditionPraise,
} from './travelerExpedition.ts';
import type {
  BirthdayThemeId,
  CustomFriendProfile,
  DrinkRecipeId,
  ExpeditionDay2ChoiceId,
  ExpeditionStoryRole,
  GuestId,
  HonoraryGuestId,
  LivingFriendshipState,
  MysteryDay1ChoiceId,
  MysteryDay2ChoiceId,
  Order,
  PastryRecipeId,
  RecipeMysteryRole,
  RegularGuestId,
  SecretDrinkRecipe,
  ServiceMode,
  StarlightDay1ChoiceId,
  StarlightDay2ChoiceId,
  StarlightStoryRole,
  TravelerRouteId,
  TravelerWishCategory,
  UnlockableRecipeId,
  WeatherType,
} from '../types/game';
import { resolveNextLivingEvent } from '../utils/livingFriendship.ts';

export const BEST_FRIEND_THRESHOLD = 3;

const COLD_DRINK_IDS = new Set<DrinkRecipeId>([
  'strawberry_milkshake',
  'vanilla_milkshake',
  'kids_mojito',
  'sunrise',
  'orange_lemonade',
  'berry_fizz',
  'mint_orange_cooler',
  'starlight_cocktail',
]);

const CAFFEINATED_DRINK_IDS = new Set<DrinkRecipeId>([
  'espresso',
  'americano',
  'espresso_macchiato',
  'cappuccino',
  'cappuccino_cinnamon',
  'latte',
  'cinnamon_latte',
  'matcha_latte',
  'traveler_mocha',
]);

const ALL_BASE_DRINK_IDS: DrinkRecipeId[] = [
  'espresso',
  'americano',
  'espresso_macchiato',
  'cappuccino',
  'cappuccino_cinnamon',
  'latte',
  'cinnamon_latte',
  'babyccino',
  'vanilla_milk_cloud',
  'cocoa_marshmallow',
  'hot_chocolate',
  'cinnamon_cocoa',
  'strawberry_milkshake',
  'vanilla_milkshake',
  'kids_mojito',
  'sunrise',
  'orange_lemonade',
  'berry_fizz',
  'mint_orange_cooler',
];

const ALL_BASE_PASTRY_IDS: PastryRecipeId[] = [
  'croissant',
  'warm_croissant',
  'chocolate_cookie',
  'donut_pink',
  'donut_pink_sprinkles',
  'donut_chocolate',
  'donut_chocolate_sprinkles',
  'donut_caramel',
  'donut_caramel_sprinkles',
  'waffle_honey',
  'waffle_berry',
  'waffle_choco',
  'pizza_margherita',
  'pizza_mushroom',
  'pizza_hawaiian',
  'pizza_cheese_corn',
  'pizza_mur_late',
];

const LATTE_ART_ELIGIBLE_DRINKS = new Set<DrinkRecipeId>([
  'espresso_macchiato',
  'cappuccino',
  'cappuccino_cinnamon',
  'babyccino',
  'vanilla_milk_cloud',
  'latte',
  'cinnamon_latte',
  'hot_chocolate',
  'matcha_latte',
  'golden_cocoa',
  'traveler_mocha',
]);

export interface GuestProfile {
  id: GuestId;
  name: string;
  subtitle: string;
  accentBg: string;
  accentBorder: string;
  greetings: string[];
  weatherGreetings: Record<WeatherType, string>;
  praises: string[];
  favoriteDrinks: DrinkRecipeId[];
  favoritePastries: PastryRecipeId[];
  /** Friendship Album (Phase 3) */
  secretFact: string;
  favoriteComboLabel: string;
  souvenirName: string;
  souvenirEmoji: string;
  isTraveler?: boolean;
  isHonorary?: boolean;
  honoraryBadge?: string;
}

export const GUESTS: Record<GuestId, GuestProfile> = {
  puh: {
    id: 'puh',
    name: 'Кошеня Пух',
    subtitle: 'Пухнастий ласунчик',
    accentBg: '#FCF0F3',
    accentBorder: '#E9B4C2',
    greetings: [
      'Мяу-мяу! Можна мені щось дуже смачненьке?',
      'Привіт! Я прибіг по свій улюблений смаколик!',
    ],
    weatherGreetings: {
      sunny: 'Мяу! Сьогодні так сонячно — хочу солодкий смаколик!',
      rainy: 'Надворі дощик... Зробиш мені щось тепленьке й ніжне?',
      snowy: 'Брр, на вулиці сніжок! Хочу зігрітися в «Мур-Лате»!',
    },
    praises: [
      'Муррр! Це найсмачніше у світі! Дякую!',
      'Няв-няв! Так ніжно й солодко! Ти супер-бариста!',
    ],
    favoriteDrinks: ['babyccino', 'cocoa_marshmallow', 'strawberry_milkshake'],
    favoritePastries: [
      'donut_pink_sprinkles',
      'donut_pink',
      'pizza_cheese_corn',
      'pizza_hawaiian',
    ],
    secretFact:
      'Щовечора перед сном Пух рахує уявні зефірки-маршмелоу замість овечок!',
    favoriteComboLabel: 'Какао з маршмелоу + Пончик із рожевою глазур’ю',
    souvenirName: 'Клубочок рожевих ниток',
    souvenirEmoji: '🧶',
  },
  persyk: {
    id: 'persyk',
    name: 'Кіт Персик',
    subtitle: 'Затишний гурман',
    accentBg: '#FBF0DF',
    accentBorder: '#DFB07C',
    greetings: [
      'Мур-привіт! Так пахне корицею й випічкою!',
      'Доброго дня! Хочу погрітися чимось запашним.',
    ],
    weatherGreetings: {
      sunny: 'Сонечко світить, а в кав’ярні так пахне корицею!',
      rainy: 'У такий дощик найкраще — капучино й теплий круасан!',
      snowy: 'За вікном снігопад — час зігрітися пухким капучино!',
    },
    praises: [
      'Муррр~ Справжня насолода! Аж вуса радіють!',
      'Ідеально! Найзатишніша кав’ярня в місті!',
    ],
    favoriteDrinks: ['cappuccino_cinnamon', 'cappuccino'],
    favoritePastries: [
      'warm_croissant',
      'croissant',
      'pizza_margherita',
      'pizza_mur_late',
    ],
    secretFact:
      'Персик зберігає вдома цілу баночку запашних паличок кориці та веде щоденник найкращих круасанів!',
    favoriteComboLabel: 'Капучино з корицею + Теплий круасан',
    souvenirName: 'Золотий осінній листок у рамці',
    souvenirEmoji: '🍂',
  },
  luna: {
    id: 'luna',
    name: 'Лисичка Луна',
    subtitle: 'Стильна мрійниця',
    accentBg: '#F5EDF8',
    accentBorder: '#CCA7D9',
    greetings: [
      'Привіт-привіт! Я мрію про яскравий коктейль!',
      'Вітаю! Зробиш для мене щось особливо красиве?',
    ],
    weatherGreetings: {
      sunny: 'У спекотний день я мрію про прохолодний яскравий коктейль!',
      rainy: 'Хоч надворі дощ, яскравий коктейль підніме мені настрій!',
      snowy: 'Сніжинки танцюють, а мені хочеться казкового напою!',
    },
    praises: [
      'Вау, просто чарівно! І на смак — казка!',
      'Ох, аж хвостик радіє! Ти готуєш як справжня чарівниця!',
    ],
    favoriteDrinks: ['sunrise', 'strawberry_milkshake'],
    favoritePastries: [
      'chocolate_cookie',
      'pizza_hawaiian',
      'pizza_margherita',
    ],
    secretFact:
      'Луна любить дивитися на вечірнє небо й вигадувати сузір’ям назви на честь смачних коктейлів!',
    favoriteComboLabel: 'Коктейль «Санрайз» + Печиво з шоколадом',
    souvenirName: 'Маленька зірочка-підвіска',
    souvenirEmoji: '🔮',
  },
  marsel: {
    id: 'marsel',
    name: 'Ведмедик Марсель',
    subtitle: 'Джентльмен у метелику',
    accentBg: '#F6EFE6',
    accentBorder: '#C7A688',
    greetings: [
      'Добридень! Один бездоганний напій, будь ласка.',
      'Мої вітання! Час для вишуканої кавової паузи.',
    ],
    weatherGreetings: {
      sunny: 'Чудовий сонячний ранок для вишуканої чашечки кави!',
      rainy: 'Дощовий день створений для ніжного лате й пончика!',
      snowy: 'У сніжну погоду чашка теплої кави — справжній скарб!',
    },
    praises: [
      'Браво! Бездоганний смак, мої оплески!',
      'Чудова робота! Обов’язково завітаю ще!',
    ],
    favoriteDrinks: ['latte', 'americano'],
    favoritePastries: [
      'donut_chocolate',
      'donut_chocolate_sprinkles',
      'pizza_mushroom',
      'pizza_mur_late',
    ],
    secretFact:
      'У Марселя вдома є аж сім бордових оксамитових краваток-метеликів — по одній на кожен день тижня!',
    favoriteComboLabel: 'Лате + Пончик із шоколадною глазур’ю',
    souvenirName: 'Вінтажна порцелянова чашечка',
    souvenirEmoji: '☕',
  },
  sofiya: {
    id: 'sofiya',
    name: 'Сова Софія',
    subtitle: 'Сонна бібліотекарка',
    accentBg: '#F5EDE1',
    accentBorder: '#C7A684',
    greetings: [
      'Угу-у... Я читала всю ніч... Мені б міцної кави...',
      'Позіхаю... Привіт! Допоможи прокинутись, будь ласка...',
    ],
    weatherGreetings: {
      sunny: 'Ой, сонечко вже високо, а я ще сонна... Кави б...',
      rainy: 'Під шум дощу так хилить у сон... Допоможи прокинутись!',
      snowy: 'Угу-у... Сніжно й сонно... Мені б гарячої кави...',
    },
    praises: [
      'Ух ти! Очі розплющились! Я знову сповнена сил!',
      'Яка бадьора кава! Тепер прочитаю ще три книжки!',
    ],
    favoriteDrinks: ['espresso', 'americano'],
    favoritePastries: [
      'warm_croissant',
      'chocolate_cookie',
      'pizza_margherita',
      'pizza_mushroom',
    ],
    secretFact:
      'Ночами при місячному світлі Софія пише добрі казки про кав’ярню «Мур-Лате» та її гостей!',
    favoriteComboLabel: 'Американо + Теплий круасан',
    souvenirName: 'Стопка міні-книжок',
    souvenirEmoji: '📚',
  },
  miya: {
    id: 'miya',
    name: 'Кролиця Мія',
    subtitle: 'Весела стрибунка',
    accentBg: '#EAF4EC',
    accentBorder: '#97C5A5',
    greetings: [
      'Привіт-привіт! Після пробіжки хочу чогось свіженького!',
      'Скок-поскок! У вас найкращі коктейлі та випічка!',
    ],
    weatherGreetings: {
      sunny: 'У таку спеку після пробіжки хочу крижаний Мохіто!',
      rainy: 'Я прибігла з-під дощу! Хочу смачненького й затишного!',
      snowy: 'Я настрибалася по снігу! Час на улюблене частування!',
    },
    praises: [
      'Юхуу! Як освіжає! Аж вушка танцюють!',
      'Неймовірно смачно! Велике кроляче дякую!',
    ],
    favoriteDrinks: ['kids_mojito', 'mint_orange_cooler', 'orange_lemonade'],
    favoritePastries: [
      'warm_croissant',
      'chocolate_cookie',
      'pizza_cheese_corn',
      'pizza_hawaiian',
    ],
    secretFact:
      'Щоранку Мія робить рівно 100 веселих стрибків у саду й мріє про найпухкіший морквяний кекс!',
    favoriteComboLabel: 'Дитячий Мохіто + Морквяний кекс',
    souvenirName: 'Керамічна баночка-морквинка',
    souvenirEmoji: '🥕',
  },
  raccoon: {
    id: 'raccoon',
    name: 'Єнотик Річі',
    subtitle: 'Винахідливий ласунчик',
    accentBg: '#F6F0E4',
    accentBorder: '#C7A97A',
    greetings: [
      'Привіт! Мої лапки відчувають, що сьогодні в меню щось неймовірно смачне!',
      'Шурх-шурх! Я приніс гарний настрій і чекаю на свіжий смаколик!',
    ],
    weatherGreetings: {
      sunny: 'Сонечко гріє — чудовий день спробувати щось новеньке в «Мур-Лате»!',
      rainy: 'Дощик стукає у вікно — у вас тут так тепло й затишно!',
      snowy: 'Я обтрусив сніжок із шарфика й прибіг до вас по частування!',
    },
    praises: [
      'Ого-го, яка смакота! Аж хвостик смугастий підстрибує від радості!',
      'Найкраща кав’ярня в лісі! Дякую від усього єнотячого серця!',
    ],
    favoriteDrinks: ['cinnamon_latte', 'hot_chocolate', 'orange_lemonade'],
    favoritePastries: [
      'donut_caramel_sprinkles',
      'waffle_honey',
      'pizza_mushroom',
      'pizza_mur_late',
    ],
    secretFact:
      'Річі щоранку дбайливо миє в струмку навіть уявні жолуді й колекціонує рецепти хрумких вафель!',
    favoriteComboLabel: 'Лате з корицею + Пончик із карамельною глазур’ю',
    souvenirName: 'Латунний жолудь удачі',
    souvenirEmoji: '🌰',
  },
  red_panda: {
    id: 'red_panda',
    name: 'Пандочка Руді',
    subtitle: 'Лагідна гімалайська мрійниця',
    accentBg: '#FCEFE8',
    accentBorder: '#DF9F86',
    greetings: [
      'Добрий день! У вашій кав’ярні пахне так тепло, немов у затишній хмаринці!',
      'Привіт-привіт! Можна мені щось ніжне й ароматне?',
    ],
    weatherGreetings: {
      sunny: 'Який теплий день! Хочеться легкого й смачного частування!',
      rainy: 'У дощову погоду так приємно сховатися під пледом у «Мур-Лате»!',
      snowy: 'Сніжок нагадує мені Гімалаї! Час на щось солоденьке й затишне!',
    },
    praises: [
      'Ммм, як ніжно й смачно! Ти справжнє диво, дякую!',
      'У мене аж вушка зашарілися від задоволення! Прекрасно!',
    ],
    favoriteDrinks: ['cinnamon_cocoa', 'vanilla_milk_cloud', 'berry_fizz'],
    favoritePastries: [
      'waffle_berry',
      'donut_caramel',
      'pizza_margherita',
      'warm_croissant',
    ],
    secretFact:
      'Руді вміє спати на найтоншій гілочці, обійнявши свій пухнастий рудий хвіст як подушку!',
    favoriteComboLabel: 'Пряне какао + Бельгійська вафля з полуницею',
    souvenirName: 'Золотий кленовий листочок',
    souvenirEmoji: '🍁',
  },
  cockatoo: {
    id: 'cockatoo',
    name: 'Папужка Коко',
    subtitle: 'Веселий співак із чубчиком',
    accentBg: '#F2F8FC',
    accentBorder: '#9EC5E0',
    greetings: [
      'Цвірінь-привіт! Мій жовтий чубчик уже танцює в очікуванні смаколика!',
      'Привіт, друзі! Заспіваю вам пісеньку за улюблене частування!',
    ],
    weatherGreetings: {
      sunny: 'Яке яскраве сонце! Ідеальний час для освіжаючого напою й хрумкої смакоти!',
      rainy: 'Крап-крап за вікном — чудова мелодія для нашої кав’ярні!',
      snowy: 'Сніжинки літають, наче пір’їнки! Зігріємося смачненьким!',
    },
    praises: [
      'Ке-ке-ке! Фантастично смачно! Мій чубчик стоїть сторчма від захвату!',
      'Браво-браво! Це заслуговує найвеселішої пісні на всю кав’ярню!',
    ],
    favoriteDrinks: ['mint_orange_cooler', 'vanilla_milkshake', 'orange_lemonade'],
    favoritePastries: [
      'pizza_hawaiian',
      'waffle_choco',
      'donut_caramel_sprinkles',
      'chocolate_cookie',
    ],
    secretFact:
      'Коко вивчив усі дзвоники кав’ярні й інколи сам весело каже «Дзінь!», коли пічка гріє круасан!',
    favoriteComboLabel: 'М’ятний цитрус + Піца «Гавайська»',
    souvenirName: 'Сонячне пір’ячко какаду',
    souvenirEmoji: '🪶',
  },
  mariyka: {
    id: 'mariyka',
    name: 'Марійка',
    subtitle: 'Почесна гостя • Сестричка власниці',
    accentBg: '#EAF7F1',
    accentBorder: '#8EC5AC',
    greetings: [
      'Привітик! Я забігла в гості до нашої найкращої кав’ярні «Мур-Лате»!',
      'Ура! Я так люблю приходити сюди до сестрички й Марципана!',
    ],
    weatherGreetings: {
      sunny: 'Сонечко світить, і я прибігла по найсмачніший смаколик!',
      rainy: 'Надворі дощик, а в нашій кав’ярні завжди тепло й весело!',
      snowy: 'На вулиці стільки снігу! Зробиш мені щось дуже смачненьке?',
    },
    praises: [
      'Вау, як смачно!! Ти найкраща бариста у всьому світі! Обіймаю! 💖',
      'Ммм, обожнюю «Мур-Лате»! Дякую-дякую, це суперсмачно!',
    ],
    favoriteDrinks: [
      'vanilla_milk_cloud',
      'strawberry_milkshake',
      'hot_chocolate',
      'berry_fizz',
      'cocoa_marshmallow',
    ],
    favoritePastries: [
      'waffle_berry',
      'donut_pink_sprinkles',
      'pizza_cheese_corn',
      'pizza_hawaiian',
      'waffle_choco',
    ],
    secretFact:
      'Марійка — найголовніша дегустаторка «Мур-Лате» й завжди першою придумує, які стікери пасують до стаканчиків!',
    favoriteComboLabel: 'Полуничний мілкшейк + Бельгійська вафля з полуницею',
    souvenirName: 'Сердечко від сестрички',
    souvenirEmoji: '💚',
    isHonorary: true,
    honoraryBadge: '👑 Почесна гостя • Сестричка',
  },
  anyutka: {
    id: 'anyutka',
    name: 'Анютка',
    subtitle: 'Власниця кав’ярні «Мур-Лате»',
    accentBg: '#FDF0F3',
    accentBorder: '#DCA0B3',
    greetings: [
      'Привіт! Зайшла перевірити, як справи в нашій кав’ярні та чи муркоче Марципан!',
      'Який сьогодні чудовий день у «Мур-Лате»! Приготуєш мені смачну паузу?',
    ],
    weatherGreetings: {
      sunny: 'Сонячний настрій у нашій кав’ярні! Хочу спробувати щось особливе з меню!',
      rainy: 'У такий затишний дощик у «Мур-Лате» найкраще влаштувати смачну перерву!',
      snowy: 'Як казково за вікном! Час почастуватися чимось смачненьким разом із Марципаном!',
    },
    praises: [
      'Ідеально! Пишаюся нашою кав’ярнею — смак просто неймовірний! ✨',
      'Ммм, справжній шедевр! Тримай додаткові монетки для розвитку «Мур-Лате»!',
    ],
    favoriteDrinks: [
      'hot_chocolate',
      'vanilla_milkshake',
      'strawberry_milkshake',
      'berry_fizz',
      'orange_lemonade',
    ],
    favoritePastries: [
      'waffle_berry',
      'waffle_choco',
      'pizza_margherita',
      'pizza_mur_late',
      'donut_caramel_sprinkles',
    ],
    secretFact:
      'Анютка створила «Мур-Лате», щоб кожен пухнастий друг у містечку завжди мав найтепліше місце для зустрічей!',
    favoriteComboLabel: 'Гарячий шоколад + Бельгійська вафля з полуницею',
    souvenirName: 'Золотий значок власниці',
    souvenirEmoji: '👑',
    isHonorary: true,
    honoraryBadge: '👑 Власниця кав’ярні',
  },
  sisters: {
    id: 'sisters',
    name: 'Анютка і Марійка',
    subtitle: 'Сестрички на затишній перерві',
    accentBg: '#FFF4EC',
    accentBorder: '#E2A68C',
    greetings: [
      'Привіт! Сьогодні ми завітали вдвох — час для нашої улюбленої сестринської смакоти! 💖',
      'Ура, ми прийшли разом! Почастуєш нас чимось особливим у «Мур-Лате»?',
    ],
    weatherGreetings: {
      sunny: 'Ми нагулялися на сонечку й прийшли вдвох до нашої улюбленої кав’ярні!',
      rainy: 'Сховалися від дощику разом у «Мур-Лате» — тут найкраще вдвох!',
      snowy: 'Ми прийшли з прогулянки по снігу! Час зігрітися смачним частуванням вдвох!',
    },
    praises: [
      'Ой, як же смачно вдвох!! Найкращий сімейний момент у «Мур-Лате»! 💖✨',
      'Дякуємо!! Це просто казка — тримай щедрий сестринський бонус +10 🐟!',
    ],
    favoriteDrinks: [
      'strawberry_milkshake',
      'vanilla_milkshake',
      'hot_chocolate',
      'cocoa_marshmallow',
      'berry_fizz',
    ],
    favoritePastries: [
      'waffle_berry',
      'waffle_choco',
      'pizza_hawaiian',
      'pizza_mur_late',
      'donut_pink_sprinkles',
    ],
    secretFact:
      'Коли Анютка і Марійка приходять до «Мур-Лате» вдвох, навіть котик Марципан муркоче вдвічі голосніше!',
    favoriteComboLabel: 'Мілкшейк + Бельгійська вафля або Піца на двох 💖',
    souvenirName: 'Сімейне фото сестричок',
    souvenirEmoji: '💖',
    isHonorary: true,
    honoraryBadge: '💖 Сестрички разом (+10 🐟)',
  },
  mandrivnyk: {
    id: 'mandrivnyk',
    name: 'Котик-мандрівник',
    subtitle: 'Добрий мандрівник із лісів',
    accentBg: '#FDF3DF',
    accentBorder: '#D5A25A',
    greetings: [
      'Я йду здалеку й трохи змерз... Чи не пригостиш мене просто так?',
    ],
    weatherGreetings: {
      sunny:
        'Я йду здалеку під спекотним сонцем і трохи втомився… Чи не пригостиш мене просто так?',
      rainy:
        'Я йду здалеку крізь дощ і трохи змерз… Чи не пригостиш мене просто так?',
      snowy:
        'Я йду здалеку крізь сніги й трохи змерз… Чи не пригостиш мене просто так?',
    },
    praises: [
      'Щиро дякую за твоє добре серце! Прийми на згадку мій рідкісний сувенір із мандрів!',
    ],
    favoriteDrinks: ['cocoa_marshmallow'],
    favoritePastries: ['warm_croissant'],
    secretFact:
      'Котик-мандрівник обійшов усі лісові стежки й збирає найрідкісніші наліпки-талісмани для добрих друзів!',
    favoriteComboLabel: 'Будь-яке частування від щирого серця 💛',
    souvenirName: 'Щаслива шишка та рідкісні стікери',
    souvenirEmoji: '🌰',
    isTraveler: true,
  },
  custom_friend: {
    id: 'custom_friend',
    name: 'Твій друг',
    subtitle: 'Власноруч створений гість «Мур-Лате» 🎨',
    accentBg: '#FDF0F6',
    accentBorder: '#DC95B2',
    greetings: [
      'Привітик! Я прибіг до тебе в гості — приготуй, будь ласка, мій улюблений смаколик! 💖',
    ],
    weatherGreetings: {
      sunny: 'Який сонячний день! Я прибіг саме до тебе в «Мур-Лате»!',
      rainy: 'Дощик мені не завада — так хотілося завітати до тебе в гості!',
      snowy: 'Крізь пухнастий сніжок я прибіг грітися в твоїй чудовій кав’ярні!',
    },
    praises: ['Ура!! Це просто найсмачніше у світі! Обіймаю тебе! 💖'],
    favoriteDrinks: ['cocoa_marshmallow', 'strawberry_milkshake'],
    favoritePastries: ['donut_pink_sprinkles', 'waffle_berry'],
    secretFact: 'Цього чарівного друга ти придумала сама у Майстерні «Мур-Лате»!',
    favoriteComboLabel: 'Улюблений дует твого друга',
    souvenirName: 'Зірочка дружби',
    souvenirEmoji: '🌟',
  },
};

export const REGULAR_GUEST_IDS: RegularGuestId[] = [
  'puh',
  'persyk',
  'luna',
  'marsel',
  'sofiya',
  'miya',
  'raccoon',
  'red_panda',
  'cockatoo',
];

export const HONORARY_GUEST_IDS: HonoraryGuestId[] = [
  'mariyka',
  'anyutka',
  'sisters',
];

const NO_CAFFEINE_GUESTS = new Set<GuestId>([
  'puh',
  'mariyka',
  'anyutka',
  'sisters',
  'custom_friend',
]);

const MATCHA_LOVING_GUESTS: RegularGuestId[] = [
  'persyk',
  'luna',
  'marsel',
  'miya',
  'raccoon',
  'red_panda',
  'cockatoo',
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickRandomExcluding<T>(arr: T[], exclude?: T | null): T {
  const filtered = exclude !== undefined && exclude !== null
    ? arr.filter((item) => item !== exclude)
    : arr;
  return pickRandom(filtered.length > 0 ? filtered : arr);
}

export function isBestFriend(
  friendship: Partial<Record<GuestId, number>>,
  guestId: GuestId
): boolean {
  if (
    guestId === 'mandrivnyk' ||
    guestId === 'mariyka' ||
    guestId === 'anyutka' ||
    guestId === 'sisters' ||
    guestId === 'custom_friend'
  ) {
    return false;
  }
  return (friendship[guestId] ?? 0) >= BEST_FRIEND_THRESHOLD;
}

export interface OrderVarietyMemory {
  recentDrinks: DrinkRecipeId[];
  recentPastries: PastryRecipeId[];
  recentGuests: GuestId[];
  lastDrinkByGuest: Partial<Record<GuestId, DrinkRecipeId>>;
  lastPastryByGuest: Partial<Record<GuestId, PastryRecipeId>>;
  recentDialogueLines: string[];
}

export function createEmptyVarietyMemory(): OrderVarietyMemory {
  return {
    recentDrinks: [],
    recentPastries: [],
    recentGuests: [],
    lastDrinkByGuest: {},
    lastPastryByGuest: {},
    recentDialogueLines: [],
  };
}

export function recordOrderInVarietyMemory(
  memory: OrderVarietyMemory,
  order: Order,
  spokenLine?: string
): OrderVarietyMemory {
  const nextDrinks =
    order.drinkId !== 'secret_daily' && order.drinkId !== 'traveler_any'
      ? [...memory.recentDrinks, order.drinkId].slice(-8)
      : memory.recentDrinks;
  const nextPastries = order.pastryId
    ? [...memory.recentPastries, order.pastryId].slice(-7)
    : memory.recentPastries;
  const nextGuests = [...memory.recentGuests, order.guestId].slice(-4);
  const nextLastDrinkByGuest =
    order.drinkId !== 'secret_daily' && order.drinkId !== 'traveler_any'
      ? { ...memory.lastDrinkByGuest, [order.guestId]: order.drinkId }
      : memory.lastDrinkByGuest;
  const nextLastPastryByGuest = order.pastryId
    ? { ...memory.lastPastryByGuest, [order.guestId]: order.pastryId }
    : memory.lastPastryByGuest;
  const nextLines = spokenLine
    ? [...memory.recentDialogueLines, spokenLine].slice(-14)
    : memory.recentDialogueLines;

  return {
    recentDrinks: nextDrinks,
    recentPastries: nextPastries,
    recentGuests: nextGuests,
    lastDrinkByGuest: nextLastDrinkByGuest,
    lastPastryByGuest: nextLastPastryByGuest,
    recentDialogueLines: nextLines,
  };
}

export interface GenerateOrderOptions {
  secretDrink?: SecretDrinkRecipe | null;
  forceSecretDrink?: boolean;
  forceTakeaway?: boolean;
  unlockedRecipes?: UnlockableRecipeId[];
  forceTraveler?: boolean;
  forceHonoraryGuest?: HonoraryGuestId | null;
  forceUnlockedRecipe?: UnlockableRecipeId | null;
  previousDrinkId?: DrinkRecipeId | 'secret_daily' | 'traveler_any';
  previousPastryId?: PastryRecipeId;
  /** Anti-repeat shuffle-bag memory so every guest orders genuinely fresh variety */
  varietyMemory?: OrderVarietyMemory;
  birthdayStory?: {
    role: 'prep_day1' | 'prep_day2' | 'finale_party';
    theme: BirthdayThemeId;
  } | null;
  mysteryStory?: {
    role: RecipeMysteryRole;
    day1Choice?: MysteryDay1ChoiceId | null;
  } | null;
  starlightStory?: {
    role: StarlightStoryRole;
  } | null;
  expeditionStory?: {
    role: ExpeditionStoryRole;
    route: TravelerRouteId;
  } | null;
  goldenCocoaUnlocked?: boolean;
  starlightCocktailUnlocked?: boolean;
  travelerMochaUnlocked?: boolean;
  livingFriendship?: LivingFriendshipState | null;
  customFriend?: CustomFriendProfile | null;
  forceCustomFriend?: boolean;
}

/**
 * Generates a guest order influenced by weather, Phase 2 creative features, and Phase 3 specials:
 * - Orders 1–2: welcoming single-drink dine-in orders.
 * - Take-away «🏃 Із собою»: #4, #7, #10, #13, #16...
 * - Special «🎒 Котик-мандрівник»: roughly every 6–7 guests (#8, #14, #20, #26...) or forced!
 * - Unlocked shop recipes (`matcha_latte`, `carrot_cake`) naturally join guest menus (and immediately showcase on purchase!).
 * - Secret Drink of the Day: ~25% of orders (or immediately after saving), Puff excluded if espresso is inside.
 */
export function generateOrder(
  orderNumber: number,
  weather: WeatherType = 'sunny',
  previousGuestId?: GuestId,
  options: GenerateOrderOptions = {}
): Order {
  const {
    secretDrink,
    forceSecretDrink,
    forceTakeaway,
    unlockedRecipes = [],
    forceTraveler,
    forceHonoraryGuest,
    forceUnlockedRecipe,
    previousDrinkId,
    previousPastryId,
    varietyMemory,
    birthdayStory,
    mysteryStory,
    starlightStory,
    expeditionStory,
    goldenCocoaUnlocked = false,
    starlightCocktailUnlocked = false,
    travelerMochaUnlocked = false,
    livingFriendship = null,
    customFriend = null,
    forceCustomFriend = false,
  } = options;

  const hasMatcha = unlockedRecipes.includes('matcha_latte');
  const hasCarrotCake = unlockedRecipes.includes('carrot_cake');

  // 0. Scripted Story Chapter moment («День народження Пуха» — theme-specific treats & Puff's party!)
  if (birthdayStory) {
    const themeMeta = BIRTHDAY_THEMES[birthdayStory.theme];
    const pastryId = resolveBirthdayPastry(
      birthdayStory.theme,
      birthdayStory.role,
      unlockedRecipes
    );

    if (birthdayStory.role === 'prep_day1') {
      return {
        id: orderNumber,
        guestId: themeMeta.prepDay1Guest,
        drinkId: themeMeta.prepDay1Drink,
        pastryId,
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        birthdayStoryRole: 'prep_day1',
        birthdayTheme: birthdayStory.theme,
      };
    }

    if (birthdayStory.role === 'prep_day2') {
      return {
        id: orderNumber,
        guestId: themeMeta.prepDay2Guest,
        drinkId: themeMeta.prepDay2Drink,
        pastryId,
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        birthdayStoryRole: 'prep_day2',
        birthdayTheme: birthdayStory.theme,
      };
    }

    // Grand Day 3 Finale: Кошеня Пух's Birthday Party (100% caffeine-free!)
    return {
      id: orderNumber,
      guestId: 'puh',
      drinkId: themeMeta.finaleDrink,
      pastryId,
      isCombo: true,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      wantsLatteArt: themeMeta.finaleWantsLatteArt,
      birthdayStoryRole: 'finale_party',
      birthdayTheme: birthdayStory.theme,
    };
  }

  // 0b. Scripted Chapter 2 Detective Story («Таємниця загубленого рецепта»)
  if (mysteryStory) {
    if (mysteryStory.role === 'mystery_day1_marsel') {
      return {
        id: orderNumber,
        guestId: 'marsel',
        drinkId:
          mysteryStory.day1Choice === 'spiced_cozy'
            ? 'cappuccino_cinnamon'
            : 'cocoa_marshmallow',
        isCombo: false,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        mysteryRole: 'mystery_day1_marsel',
      };
    }
    if (mysteryStory.role === 'mystery_day2_sofiya') {
      return {
        id: orderNumber,
        guestId: 'sofiya',
        drinkId: 'americano',
        isCombo: false,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        mysteryRole: 'mystery_day2_sofiya',
      };
    }
    if (mysteryStory.role === 'mystery_day2_persyk') {
      return {
        id: orderNumber,
        guestId: 'persyk',
        drinkId: 'cappuccino',
        pastryId: 'warm_croissant',
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        mysteryRole: 'mystery_day2_persyk',
      };
    }
    return {
      id: orderNumber,
      guestId: 'marsel',
      drinkId: 'golden_cocoa',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      mysteryRole: 'mystery_day3_finale',
    };
  }

  // 0c. Scripted Chapter 3 Story («Зоряна ніч Лисички Луни»)
  if (starlightStory) {
    if (starlightStory.role === 'starlight_day1_luna') {
      return {
        id: orderNumber,
        guestId: 'luna',
        drinkId: 'strawberry_milkshake',
        pastryId: 'chocolate_cookie',
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'takeaway',
        starlightRole: 'starlight_day1_luna',
      };
    }
    if (starlightStory.role === 'starlight_day2_miya') {
      return {
        id: orderNumber,
        guestId: 'miya',
        drinkId: 'kids_mojito',
        isCombo: false,
        weatherAtArrival: weather,
        serviceMode: 'takeaway',
        starlightRole: 'starlight_day2_miya',
      };
    }
    if (starlightStory.role === 'starlight_day2_marsel') {
      return {
        id: orderNumber,
        guestId: 'marsel',
        drinkId: 'latte',
        pastryId: 'warm_croissant',
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        starlightRole: 'starlight_day2_marsel',
      };
    }
    return {
      id: orderNumber,
      guestId: 'luna',
      drinkId: 'starlight_cocktail',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      starlightRole: 'starlight_day3_finale',
    };
  }

  // 0d. Scripted Chapter 4 Story («Дороги Котика-мандрівника»)
  if (expeditionStory) {
    const routeMeta = TRAVELER_ROUTES[expeditionStory.route];
    if (expeditionStory.role === 'expedition_day1_pack') {
      return {
        id: orderNumber,
        guestId: 'mandrivnyk',
        drinkId: routeMeta.packDrinkId,
        pastryId: routeMeta.packPastryId,
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'takeaway',
        expeditionRole: 'expedition_day1_pack',
        expeditionRoute: expeditionStory.route,
      };
    }
    if (expeditionStory.role === 'expedition_day2_postcard') {
      return {
        id: orderNumber,
        guestId: 'persyk',
        drinkId: 'cappuccino',
        pastryId: 'warm_croissant',
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        expeditionRole: 'expedition_day2_postcard',
        expeditionRoute: expeditionStory.route,
      };
    }
    return {
      id: orderNumber,
      guestId: 'mandrivnyk',
      drinkId: 'traveler_mocha',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      expeditionRole: 'expedition_day3_return',
      expeditionRoute: expeditionStory.route,
    };
  }

  // 1. Immediate showcase when player creates a brand-new Secret Drink!
  if (secretDrink && forceSecretDrink) {
    const hasCaffeine =
      secretDrink.category === 'hot' &&
      ((secretDrink.hotIngredients?.espresso ?? 0) > 0 ||
        (secretDrink.hotIngredients?.matcha ?? 0) > 0);
    const pool = REGULAR_GUEST_IDS.filter(
      (id) => id !== previousGuestId && (!hasCaffeine || id !== 'puh')
    );
    const guestId = pickRandom(pool);
    const wantsLatteArt =
      secretDrink.category === 'hot' &&
      ((secretDrink.hotIngredients?.foam ?? 0) > 0 ||
        (secretDrink.hotIngredients?.warmMilk ?? 0) > 0);
    return {
      id: orderNumber,
      guestId,
      drinkId: 'secret_daily',
      secretDrink,
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      wantsLatteArt,
    };
  }

  // 2. Immediate showcase when player unlocks a brand-new Shop Recipe!
  if (forceUnlockedRecipe === 'matcha_latte' && hasMatcha) {
    const pool = MATCHA_LOVING_GUESTS.filter((id) => id !== previousGuestId);
    const guestId = pickRandom(pool.length > 0 ? pool : MATCHA_LOVING_GUESTS);
    return {
      id: orderNumber,
      guestId,
      drinkId: 'matcha_latte',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      wantsLatteArt: true,
    };
  }
  if (forceUnlockedRecipe === 'carrot_cake' && hasCarrotCake) {
    const guestId: RegularGuestId =
      previousGuestId === 'miya' ? 'persyk' : 'miya';
    const guest = GUESTS[guestId];
    return {
      id: orderNumber,
      guestId,
      drinkId: pickRandom(guest.favoriteDrinks),
      pastryId: 'carrot_cake',
      isCombo: true,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
    };
  }

  // 2b. Wave 4 Forced Custom Friend: when player invites their created friend, they arrive immediately next!
  if (customFriend?.enabled && forceCustomFriend) {
    const cfDrink = customFriend.favoriteDrinkId;
    const cfPastry = customFriend.favoritePastryId;
    const cfLatteArt =
      LATTE_ART_ELIGIBLE_DRINKS.has(cfDrink) && Math.random() < 0.45;
    return {
      id: orderNumber,
      guestId: 'custom_friend',
      drinkId: cfDrink,
      pastryId: cfPastry,
      isCombo: true,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      wantsLatteArt: cfLatteArt,
    };
  }

  // 3. Special Traveler Cat «Котик-мандрівник» (~every 6 guests: #8, #14, #20, #26... or forced)
  const isScheduledTraveler =
    orderNumber >= 8 && (orderNumber - 2) % 6 === 0 && previousGuestId !== 'mandrivnyk';
  if (forceTraveler || isScheduledTraveler) {
    const wishCategories: TravelerWishCategory[] =
      weather === 'sunny' ? ['cold', 'pastry', 'hot'] : ['hot', 'pastry', 'cold'];
    const wish = wishCategories[Math.floor(orderNumber / 6) % wishCategories.length];
    return {
      id: orderNumber,
      guestId: 'mandrivnyk',
      drinkId: 'traveler_any',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      isTravelerGuest: true,
      travelerWishCategory: wish,
    };
  }

  // Warm family opening pair: first café owner Anyutka (#1), then little sister Mariyka (#2)!
  if (orderNumber === 1) {
    return {
      id: 1,
      guestId: 'anyutka',
      drinkId: 'cocoa_marshmallow',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      isHonoraryGuest: true,
    };
  }
  if (orderNumber === 2) {
    return {
      id: 2,
      guestId: 'mariyka',
      drinkId: 'vanilla_milk_cloud',
      isCombo: false,
      weatherAtArrival: weather,
      serviceMode: 'dine-in',
      isHonoraryGuest: true,
    };
  }

  // Roughly every 3rd guest after #2 (#4, #7, #10, #13, #16...) is a «🏃 Із собою» take-away order
  const serviceMode: ServiceMode =
    forceTakeaway || (orderNumber >= 4 && (orderNumber - 1) % 3 === 0)
      ? 'takeaway'
      : 'dine-in';

  // From Order #3 onward: full random rotation across all 9 animal friends + living events + periodic family visits!
  // 3b. Living Friendship Events (Cross-guest secret gifts & cozy mood riddles!)
  if (livingFriendship) {
    const livingEvent = resolveNextLivingEvent(
      livingFriendship,
      orderNumber,
      previousGuestId
    );
    if (livingEvent?.type === 'receive_gift') {
      const meta = FRIENDSHIP_MOMENTS[livingEvent.momentId];
      return {
        id: orderNumber,
        guestId: meta.toGuestId,
        drinkId: meta.receiveDrinkId,
        isCombo: false,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        friendGiftRole: 'receive',
        friendGiftMomentId: meta.id,
        friendGiftPartnerId: meta.fromGuestId,
        friendGiftWishText: livingEvent.wishText,
      };
    }
    if (livingEvent?.type === 'send_gift') {
      const meta = FRIENDSHIP_MOMENTS[livingEvent.momentId];
      return {
        id: orderNumber,
        guestId: meta.fromGuestId,
        drinkId: meta.sendDrinkId,
        pastryId: meta.sendPastryId,
        isCombo: true,
        weatherAtArrival: weather,
        serviceMode: 'takeaway',
        friendGiftRole: 'send',
        friendGiftMomentId: meta.id,
        friendGiftPartnerId: meta.toGuestId,
      };
    }
    if (livingEvent?.type === 'mood_riddle') {
      return {
        id: orderNumber,
        guestId: livingEvent.riddle.guestId,
        drinkId: livingEvent.riddle.drinkId,
        isCombo: false,
        weatherAtArrival: weather,
        serviceMode: 'dine-in',
        isMoodRiddle: true,
        moodRiddlePrompt: livingEvent.riddle.prompt,
      };
    }
  }

  // Helper to assemble the full eligible café menu for true random variety (respecting caffeine safety & unlocked items!)
  const buildEligibleDrinks = (gId: GuestId): DrinkRecipeId[] => {
    const noCaffeine = NO_CAFFEINE_GUESTS.has(gId);
    const all: DrinkRecipeId[] = [
      ...ALL_BASE_DRINK_IDS,
      ...(hasMatcha ? (['matcha_latte'] as DrinkRecipeId[]) : []),
      ...(goldenCocoaUnlocked ? (['golden_cocoa'] as DrinkRecipeId[]) : []),
      ...(travelerMochaUnlocked ? (['traveler_mocha'] as DrinkRecipeId[]) : []),
      ...(starlightCocktailUnlocked
        ? (['starlight_cocktail'] as DrinkRecipeId[])
        : []),
    ];
    return noCaffeine ? all.filter((d) => !CAFFEINATED_DRINK_IDS.has(d)) : all;
  };

  const buildEligiblePastries = (): PastryRecipeId[] => [
    ...ALL_BASE_PASTRY_IDS,
    ...(hasCarrotCake ? (['carrot_cake'] as PastryRecipeId[]) : []),
  ];

  const pickVariedDrink = (gId: GuestId): DrinkRecipeId => {
    const guest = GUESTS[gId];
    const allEligible = buildEligibleDrinks(gId);
    const favPool = guest.favoriteDrinks.filter((d) => allEligible.includes(d));
    // True random variety: 85% full eligible menu, only 15% signature favorite!
    const useFullMenu = favPool.length === 0 || Math.random() < 0.85;
    const basePool = useFullMenu ? allEligible : favPool;

    const coldPool = basePool.filter((d) => COLD_DRINK_IDS.has(d));
    const hotPool = basePool.filter((d) => !COLD_DRINK_IDS.has(d));

    // Gentle 35% weather nudge instead of 60% lock-in so sunny days explore hot drinks too!
    let chosenPool = basePool;
    if (weather === 'sunny' && coldPool.length > 0 && Math.random() < 0.35) {
      chosenPool = coldPool;
    } else if (weather !== 'sunny' && hotPool.length > 0 && Math.random() < 0.4) {
      chosenPool = hotPool;
    }

    const prevDrinkExclude =
      previousDrinkId &&
      previousDrinkId !== 'secret_daily' &&
      previousDrinkId !== 'traveler_any'
        ? previousDrinkId
        : undefined;
    const guestLastDrink = varietyMemory?.lastDrinkByGuest[gId];
    const recentDrinkSet = new Set<DrinkRecipeId>(varietyMemory?.recentDrinks ?? []);
    if (prevDrinkExclude) recentDrinkSet.add(prevDrinkExclude);
    if (guestLastDrink) recentDrinkSet.add(guestLastDrink);

    // Tier 1: Avoid all recent drinks (up to 8) + this guest's last drink
    const freshInChosen = chosenPool.filter((d) => !recentDrinkSet.has(d));
    if (freshInChosen.length > 0) return pickRandom(freshInChosen);
    const freshInAll = allEligible.filter((d) => !recentDrinkSet.has(d));
    if (freshInAll.length > 0) return pickRandom(freshInAll);

    // Tier 2: At minimum never repeat this guest's last drink or the immediately previous drink
    const nonImmediate = allEligible.filter(
      (d) => d !== prevDrinkExclude && d !== guestLastDrink
    );
    if (nonImmediate.length > 0) return pickRandom(nonImmediate);
    return pickRandomExcluding(allEligible, prevDrinkExclude);
  };

  const pickVariedPastry = (gId: GuestId): PastryRecipeId => {
    const guest = GUESTS[gId];
    const allPastries = buildEligiblePastries();
    const favPool = guest.favoritePastries.filter((p) => allPastries.includes(p));
    // 85% full pastry/waffle/donut/pizza variety, 15% guest favorite
    const pool = favPool.length === 0 || Math.random() < 0.85 ? allPastries : favPool;

    const guestLastPastry = varietyMemory?.lastPastryByGuest[gId];
    const recentPastrySet = new Set<PastryRecipeId>(varietyMemory?.recentPastries ?? []);
    if (previousPastryId) recentPastrySet.add(previousPastryId);
    if (guestLastPastry) recentPastrySet.add(guestLastPastry);

    const freshInPool = pool.filter((p) => !recentPastrySet.has(p));
    if (freshInPool.length > 0) return pickRandom(freshInPool);
    const freshInAll = allPastries.filter((p) => !recentPastrySet.has(p));
    if (freshInAll.length > 0) return pickRandom(freshInAll);

    const nonImmediate = allPastries.filter(
      (p) => p !== previousPastryId && p !== guestLastPastry
    );
    if (nonImmediate.length > 0) return pickRandom(nonImmediate);
    return pickRandomExcluding(allPastries, previousPastryId);
  };

  // 3c. Honorary VIP Family Visits: Mariyka, Anyutka & Sisters Duo on clean even slots (#10, #16, #22, #28...) — zero collision with Traveler (#8,#14,#20) or Living Friendship (odd slots)!
  const isScheduledHonorary =
    orderNumber >= 10 &&
    orderNumber % 6 === 4 &&
    !HONORARY_GUEST_IDS.includes(previousGuestId as HonoraryGuestId);
  const honoraryId: HonoraryGuestId | null =
    forceHonoraryGuest ??
    (isScheduledHonorary
      ? HONORARY_GUEST_IDS[Math.floor(orderNumber / 6) % HONORARY_GUEST_IDS.length]
      : null);

  if (honoraryId) {
    const isSistersDuo = honoraryId === 'sisters';
    const honCombo = isSistersDuo || Math.random() < 0.72;
    const honDrink = pickVariedDrink(honoraryId);
    const honPastry = honCombo ? pickVariedPastry(honoraryId) : undefined;
    const honLatteArt =
      serviceMode === 'dine-in' &&
      LATTE_ART_ELIGIBLE_DRINKS.has(honDrink) &&
      Math.random() < 0.55;
    return {
      id: orderNumber,
      guestId: honoraryId,
      drinkId: honDrink,
      pastryId: honPastry,
      isCombo: honCombo,
      weatherAtArrival: weather,
      serviceMode: isSistersDuo ? 'dine-in' : serviceMode,
      wantsLatteArt: honLatteArt,
      isHonoraryGuest: true,
    };
  }

  // 3d. Wave 4 Custom Created Friend visits (~16% chance when enabled, OR immediately when forced right after creation!)
  if (
    customFriend?.enabled &&
    (forceCustomFriend ||
      (orderNumber >= 3 &&
        previousGuestId !== 'custom_friend' &&
        Math.random() < 0.16))
  ) {
    const cfCombo = forceCustomFriend || Math.random() < 0.65;
    const cfDrink =
      forceCustomFriend || Math.random() < 0.55
        ? customFriend.favoriteDrinkId
        : pickVariedDrink('custom_friend');
    const cfPastry = cfCombo
      ? forceCustomFriend || Math.random() < 0.55
        ? customFriend.favoritePastryId
        : pickVariedPastry('custom_friend')
      : undefined;
    const cfLatteArt =
      serviceMode === 'dine-in' &&
      LATTE_ART_ELIGIBLE_DRINKS.has(cfDrink) &&
      Math.random() < 0.45;
    return {
      id: orderNumber,
      guestId: 'custom_friend',
      drinkId: cfDrink,
      pastryId: cfPastry,
      isCombo: cfCombo,
      weatherAtArrival: weather,
      serviceMode: forceCustomFriend ? 'dine-in' : serviceMode,
      wantsLatteArt: cfLatteArt,
    };
  }

  // Orders 3+: Rich true random menu variety across all 9 animal friends, 23 drinks & 18 pastries/pizzas!
  const isCombo = orderNumber % 2 === 1 || Math.random() < 0.25;

  // ~20% chance to request the player's Secret Drink of the Day (if created)
  if (secretDrink && Math.random() < 0.2) {
    const hasCaffeine =
      secretDrink.category === 'hot' &&
      ((secretDrink.hotIngredients?.espresso ?? 0) > 0 ||
        (secretDrink.hotIngredients?.matcha ?? 0) > 0);
    const pool = REGULAR_GUEST_IDS.filter(
      (id) => id !== previousGuestId && (!hasCaffeine || !NO_CAFFEINE_GUESTS.has(id))
    );
    const guestId = pickRandom(pool);
    const pastryId = isCombo ? pickVariedPastry(guestId) : undefined;
    const wantsLatteArt =
      serviceMode === 'dine-in' &&
      secretDrink.category === 'hot' &&
      ((secretDrink.hotIngredients?.foam ?? 0) > 0 ||
        ((secretDrink.hotIngredients?.warmMilk ?? 0) > 0 &&
          ((secretDrink.hotIngredients?.cocoa ?? 0) > 0 ||
            (secretDrink.hotIngredients?.espresso ?? 0) > 0 ||
            (secretDrink.hotIngredients?.matcha ?? 0) > 0))) &&
      Math.random() < 0.5;

    return {
      id: orderNumber,
      guestId,
      drinkId: 'secret_daily',
      secretDrink,
      pastryId,
      isCombo,
      weatherAtArrival: weather,
      serviceMode,
      wantsLatteArt,
    };
  }

  // Fair shuffle-bag selection across ALL 9 animal friends (avoiding recent 4 guests when possible!)
  const recentGuestSet = new Set<GuestId>(varietyMemory?.recentGuests ?? []);
  if (previousGuestId) recentGuestSet.add(previousGuestId);
  const freshGuests = REGULAR_GUEST_IDS.filter((id) => !recentGuestSet.has(id));
  const guestPool =
    freshGuests.length > 0
      ? freshGuests
      : REGULAR_GUEST_IDS.filter((id) => id !== previousGuestId);
  const guestId = pickRandom(guestPool);
  const drinkId = pickVariedDrink(guestId);
  const pastryId = isCombo ? pickVariedPastry(guestId) : undefined;

  const wantsLatteArt =
    serviceMode === 'dine-in' &&
    LATTE_ART_ELIGIBLE_DRINKS.has(drinkId) &&
    Math.random() < 0.45;

  return {
    id: orderNumber,
    guestId,
    drinkId,
    pastryId,
    isCombo,
    weatherAtArrival: weather,
    serviceMode,
    wantsLatteArt,
  };
}

export function buildOrderGreeting(
  order: Order,
  drinkName: string,
  weather: WeatherType,
  mysteryContext?: {
    day1Choice?: MysteryDay1ChoiceId | null;
    day2Choice?: MysteryDay2ChoiceId | null;
    starlightDay1Choice?: StarlightDay1ChoiceId | null;
    starlightDay2Choice?: StarlightDay2ChoiceId | null;
    expeditionDay2Choice?: ExpeditionDay2ChoiceId | null;
    expeditionTravelWish?: string | null;
    recentLines?: readonly string[];
    customFriendName?: string | null;
  }
): string {
  const recentLines = mysteryContext?.recentLines;
  // Wave 4 Custom Friend personalized greeting using their chosen name!
  if (order.guestId === 'custom_friend' && mysteryContext?.customFriendName) {
    const friendName = mysteryContext.customFriendName;
    const pastryName = order.pastryId ? PASTRY_RECIPES[order.pastryId].name : null;
    const customPool = pastryName
      ? [
          `Привітик! Це я, ${friendName}! Приготуєш мені «${drinkName}» та «${pastryName}», будь ласка? 💖`,
          `Ура, я вже в «Мур-Лате»! Я — ${friendName}, і сьогодні мрію про «${drinkName}» та «${pastryName}»! ✨`,
          `Мур-привіт! ${friendName} завітав у гості за улюбленим дуетом: «${drinkName}» і «${pastryName}»! 🐾`,
        ]
      : [
          `Привітик! Це я, ${friendName}! Зроби мені, будь ласка, «${drinkName}»! 💖`,
          `Ура! ${friendName} прибіг у «Мур-Лате» — приготуєш для мене «${drinkName}»? ✨`,
        ];
    return pickVariedLine(customPool, recentLines, order.id);
  }
  // Chapter 4: Traveler's Roads scripted dialogues
  if (order.expeditionRole && order.expeditionRoute) {
    return getExpeditionGreeting(
      order.expeditionRole,
      order.expeditionRoute,
      mysteryContext?.expeditionDay2Choice ?? null,
      mysteryContext?.expeditionTravelWish ?? null
    );
  }

  // Chapter 3: Luna's Starlight Night scripted dialogues with remembered choices
  if (order.starlightRole) {
    return getStarlightGreeting(
      order.starlightRole,
      mysteryContext?.starlightDay1Choice ?? null,
      mysteryContext?.starlightDay2Choice ?? null
    );
  }

  // Chapter 2: Detective Story scripted dialogues with remembered choices
  if (order.mysteryRole) {
    return getMysteryGreeting(
      order.mysteryRole,
      mysteryContext?.day1Choice ?? null,
      mysteryContext?.day2Choice ?? null
    );
  }

  // Step 05: Puff's Birthday Story Chapter scripted dialogues
  if (order.birthdayStoryRole && order.birthdayTheme) {
    const themeMeta = BIRTHDAY_THEMES[order.birthdayTheme];
    if (order.birthdayStoryRole === 'prep_day1') {
      return themeMeta.prepDay1Greeting;
    }
    if (order.birthdayStoryRole === 'prep_day2') {
      return themeMeta.prepDay2Greeting;
    }
    return themeMeta.finaleGreeting;
  }

  // Living Friendship: Cross-guest surprise gift & mood riddles
  if (order.friendGiftRole && order.friendGiftMomentId) {
    const meta = FRIENDSHIP_MOMENTS[order.friendGiftMomentId];
    if (order.friendGiftRole === 'send') {
      return meta.sendGreeting;
    }
    const wishQuote = order.friendGiftWishText
      ? ` І яке миле побажання на стаканчику: «${order.friendGiftWishText}»!`
      : '';
    return `${meta.receiveGreeting}${wishQuote}`;
  }
  if (order.isMoodRiddle && order.moodRiddlePrompt) {
    return order.moodRiddlePrompt;
  }

  // Special Traveler Cat greeting
  if (order.isTravelerGuest) {
    const feeling = weather === 'sunny' ? 'втомився' : 'змерз';
    const wishText =
      order.travelerWishCategory === 'cold'
        ? 'прохолодним коктейлем'
        : order.travelerWishCategory === 'pastry'
          ? 'смаколиком'
          : 'теплим напоєм';
    const pool = [
      `Я йду здалеку й трохи ${feeling}… Чи не пригостиш мене будь-яким ${wishText} просто так?`,
      `Мої лапки пройшли довгу лісову дорогу… Пригостиш мене будь-яким ${wishText} просто так, від щирого серця?`,
      `Я побачив тепле світло вікон «Мур-Лате»! Пригостиш мандрівника будь-яким ${wishText} просто так?`,
    ];
    return pickVariedLine(pool, recentLines, order.id);
  }

  const pickLatteArtSuffix = () =>
    order.drinkId === 'latte' || order.drinkId === 'cinnamon_latte'
      ? pickVariedLine(LATTE_ART_MILK_SUFFIXES, recentLines, order.id)
      : pickVariedLine(LATTE_ART_SUFFIXES, recentLines, order.id);

  // Secret drink greeting
  if (order.drinkId === 'secret_daily' && order.secretDrink) {
    if (order.serviceMode === 'takeaway') {
      return `Ой, поспішаю, але вже знаю про ваш секретний «${drinkName}»! Зроби, будь ласка, із собою та зі стікером!`;
    }
    const secretPool = [
      `Я вже знаю про ваш секретний «${drinkName}»! Приготуєш мені його?`,
      `Усе містечко шепочеться про ваш фірмовий «${drinkName}»! Можна скуштувати?`,
      `Мрію спробувати ваш авторський «${drinkName}»! Зробиш мені чашечку?`,
    ];
    return pickVariedLine(secretPool, recentLines, order.id);
  }

  // Take-away greeting (5+ rich templates, mentions combo pastry/pizza when present!)
  if (order.serviceMode === 'takeaway') {
    if (order.pastryId) {
      const pastryName = PASTRY_RECIPES[order.pastryId].name;
      const pool = TAKEAWAY_COMBO_TEMPLATES.map((fn) => fn(drinkName, pastryName));
      return pickVariedLine(pool, recentLines, order.id);
    }
    const pool = TAKEAWAY_SINGLE_TEMPLATES.map((fn) => fn(drinkName));
    return pickVariedLine(pool, recentLines, order.id);
  }

  // Newly unlocked / legendary drinks dedicated greetings
  if (order.drinkId === 'traveler_mocha') {
    const baseMocha =
      'Кажуть, Котик-мандрівник привіз легендарне «Мокко мандрівника»! Приготуєш мені чашку цієї смакоти?';
    return order.wantsLatteArt
      ? `${baseMocha} ${pickLatteArtSuffix()}`
      : baseMocha;
  }
  if (order.drinkId === 'starlight_cocktail') {
    return 'Яка чарівна легенда — «Зоряний коктейль Луни»! Зроби, будь ласка, мені цей іскристий келих!';
  }
  if (order.drinkId === 'golden_cocoa') {
    const baseGolden =
      'Усі в містечку говорять про розгадане «Золоте какао «Мур-Лате»»! Приготуєш мені чашечку цієї легенди?';
    return order.wantsLatteArt
      ? `${baseGolden} ${pickLatteArtSuffix()}`
      : baseGolden;
  }
  if (order.drinkId === 'matcha_latte') {
    const baseMatcha =
      'Ой, у вас у меню з’явився ніжний «Матча-Лате»! Приготуєш мені його?';
    return order.wantsLatteArt
      ? `${baseMatcha} ${pickLatteArtSuffix()}`
      : baseMatcha;
  }
  if (order.pastryId === 'carrot_cake') {
    const baseCarrot = `Ммм, так пахне свіжим «Морквяним кексом»! Зробиш мені «${drinkName}» і кекс?`;
    return order.wantsLatteArt
      ? `${baseCarrot} ${pickLatteArtSuffix()}`
      : baseCarrot;
  }
  if (order.pastryId && isPizzaRecipeId(order.pastryId)) {
    const pizzaName = PASTRY_RECIPES[order.pastryId].name;
    const pool =
      order.guestId === 'sisters'
        ? [
            `Ми завітали вдвох! Приготуєш нам «${drinkName}» та гарячу «${pizzaName}»?`,
            `Хі-хі, влаштовуємо сестринську піца-вечірку! Зроби нам «${pizzaName}» і «${drinkName}»!`,
            `Як смачно пахне з пічки! Хочемо вдвох «${drinkName}» та «${pizzaName}»!`,
          ]
        : PIZZA_ORDER_TEMPLATES.map((fn) => fn(drinkName, pizzaName));
    const basePizza = pickVariedLine(pool, recentLines, order.id);
    return order.wantsLatteArt
      ? `${basePizza} ${pickLatteArtSuffix()}`
      : basePizza;
  }
  if (order.pastryId && order.pastryId.startsWith('waffle_')) {
    const waffleName = PASTRY_RECIPES[order.pastryId].name;
    const pool =
      order.guestId === 'sisters'
        ? [
            `Ми так любимо хрумкі вафлі вдвох! Зроби нам, будь ласка, «${drinkName}» і «${waffleName}»!`,
            `Ура, сестринський десерт! Хочемо «${waffleName}» разом із «${drinkName}»!`,
          ]
        : WAFFLE_ORDER_TEMPLATES.map((fn) => fn(drinkName, waffleName));
    const baseWaffle = pickVariedLine(pool, recentLines, order.id);
    return order.wantsLatteArt
      ? `${baseWaffle} ${pickLatteArtSuffix()}`
      : baseWaffle;
  }

  // Rich non-repeating character & weather greetings (×5 variety across all 12 guests!)
  const guest = GUESTS[order.guestId];
  const charPool = GUEST_GREETING_POOLS[order.guestId] ?? guest.greetings;
  const weatherPool = [
    guest.weatherGreetings[weather],
    ...WEATHER_MOOD_OPENERS[weather],
  ];
  const introPool =
    order.id >= 3 && order.id % 3 === 0 ? [...weatherPool, ...charPool] : charPool;
  const intro = pickVariedLine(introPool, recentLines, order.id);

  let base: string;
  if (order.id >= 3) {
    const pastryName = order.pastryId ? PASTRY_RECIPES[order.pastryId].name : null;
    const requestVariations = pastryName
      ? [
          `${intro} Сьогодні хочу «${drinkName}» та «${pastryName}»!`,
          `${intro} Приготуєш мені «${drinkName}» і ще «${pastryName}»?`,
          `${intro} Мрію про дует: «${drinkName}» і «${pastryName}»!`,
        ]
      : [
          `${intro} Сьогодні хочу скуштувати «${drinkName}»!`,
          `${intro} Приготуєш мені «${drinkName}», будь ласка?`,
          `${intro} Дуже хочеться саме «${drinkName}»!`,
        ];
    base = pickVariedLine(requestVariations, recentLines, order.id);
  } else {
    base = intro;
  }

  if (order.wantsLatteArt) {
    return `${base} ${pickLatteArtSuffix()}`;
  }
  return base;
}

export function buildOrderPraise(
  order: Order,
  options: {
    hasLatteArt: boolean;
    hasTakeawayDecor: boolean;
    wishText?: string;
    isSecretDrink: boolean;
    isBestFriendBonus?: boolean;
    travelerGiftLabel?: string;
    travelerAllCollected?: boolean;
    mysteryDay2Choice?: MysteryDay2ChoiceId | null;
    starlightDay2Choice?: StarlightDay2ChoiceId | null;
    recentLines?: readonly string[];
  }
): string {
  if (order.expeditionRole && order.expeditionRoute) {
    return getExpeditionPraise(order.expeditionRole, order.expeditionRoute);
  }
  if (order.starlightRole) {
    return getStarlightPraise(
      order.starlightRole,
      options.starlightDay2Choice ?? null
    );
  }
  if (order.mysteryRole) {
    return getMysteryPraise(
      order.mysteryRole,
      options.mysteryDay2Choice ?? null
    );
  }
  if (order.birthdayStoryRole === 'finale_party' && order.birthdayTheme) {
    return BIRTHDAY_THEMES[order.birthdayTheme].finalePraise;
  }
  if (order.birthdayStoryRole && order.birthdayTheme) {
    const themeTitle = BIRTHDAY_THEMES[order.birthdayTheme].title;
    return `Смакота! «${themeTitle}» для Пуха буде просто чарівною — тримай бонус!`;
  }
  if (order.friendGiftRole && order.friendGiftMomentId) {
    const meta = FRIENDSHIP_MOMENTS[order.friendGiftMomentId];
    return order.friendGiftRole === 'send'
      ? meta.sendPraise
      : meta.receivePraise;
  }
  if (order.isMoodRiddle) {
    return 'Вау!! Ти розгадала мій настрій — саме те, чого хотілося! Ось бонус +10 🐟 за кмітливість!';
  }

  if (order.isTravelerGuest) {
    if (options.travelerGiftLabel) {
      return `Ой, яке ж у тебе добре серце! Дякую за частування! Дарую тобі рідкісний стікер «${options.travelerGiftLabel}» на згадку!`;
    }
    if (options.travelerAllCollected) {
      return `Дякую, добрий друже! Прийми теплу листівку-подяку та +20 🐟, які я знайшов біля лісової річки!`;
    }
    return GUESTS.mandrivnyk.praises[0];
  }

  const guest = GUESTS[order.guestId];
  const praisePool = GUEST_PRAISE_POOLS[order.guestId] ?? guest.praises;
  const base = pickVariedLine(praisePool, options.recentLines, order.id);
  const friendNote = options.isBestFriendBonus ? ' (+5 🐟 від найкращого друга 💖)' : '';

  if (options.isSecretDrink) {
    return `Вау!! Секретний «${order.secretDrink?.name}» — просто магія! Ось +25 рибок!${friendNote}`;
  }
  if (order.drinkId === 'golden_cocoa') {
    return `Ммм!! Легендарне «Золоте какао «Мур-Лате»» — найзатишніший смак у світі! Ось +25 🐟!${friendNote}`;
  }
  if (order.drinkId === 'starlight_cocktail') {
    return `Вау!! «Зоряний коктейль Луни» іскриться як справжній зорепад! Ось +25 🐟!${friendNote}`;
  }
  if (order.drinkId === 'traveler_mocha') {
    return `Ммм!! «Мокко мандрівника» зігріває, мов тепле вогнище в лісі! Ось +25 🐟!${friendNote}`;
  }
  if (options.hasTakeawayDecor) {
    const wishNote = options.wishText ? ` І дякую за «${options.wishText}»!` : '';
    const takeawayPraises = [
      `Який милий стаканчик зі стікером!${wishNote} Ти чудо-бариста!${friendNote}`,
      `Ух ти, такий красивий стаканчик у дорогу!${wishNote} Дякую від щирого серця!${friendNote}`,
      `Обожнюю ваші стікери на стаканчиках!${wishNote} Смакота неймовірна!${friendNote}`,
    ];
    return pickVariedLine(takeawayPraises, options.recentLines, order.id);
  }
  if (options.hasLatteArt) {
    const artPraises = order.wantsLatteArt
      ? [
          `Ой, який чарівний малюнок на пінці! Аж шкода пити — тримай бонус!${friendNote}`,
          `Вау, справжній шедевр на пінці! Спершу сфотографую на згадку!${friendNote}`,
          `Яка краса на пінці! У тебе справжній талант художниці-бариста!${friendNote}`,
        ]
      : [
          `Ого, ти ще й малюнок на пінці зробила! Я в захваті — тримай чайові!${friendNote}`,
          `Який приємний сюрприз на пінці! Це наймиліша чашка дня!${friendNote}`,
        ];
    return pickVariedLine(artPraises, options.recentLines, order.id);
  }
  return `${base}${friendNote}`;
}
