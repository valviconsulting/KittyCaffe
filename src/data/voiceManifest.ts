import type {
  BlenderIngredientId,
  DonutGlaze,
  DrinkRecipeId,
  HotIngredientId,
  PastryRecipeId,
  PizzaToppingId,
  PreparedPastry,
  StationTab,
  TallGlassIngredientId,
  WaffleTopping,
} from '../types/game';

export type VoiceGender = 'female' | 'child' | 'male';

export interface VoiceClipSpec {
  id: VoiceClipId;
  text: string;
  voice: VoiceGender;
}

export type LetterVoiceClipId =
  | 'letter_welcome_marzipan'
  | 'letter_puh_cocoa'
  | 'letter_sofiya_stories'
  | 'letter_miya_garden'
  | 'letter_marsel_mystery'
  | 'letter_traveler_postcard'
  | 'letter_luna_stars'
  | 'letter_warm_heart';

export type VoiceClipId =
  // 23 Drinks
  | `drink_${DrinkRecipeId}`
  // 18 Pastries & Pizzas
  | `pastry_${PastryRecipeId}`
  // Hot & Cold Ingredients (16 + whippedCream)
  | `ing_${HotIngredientId}`
  | `ing_${TallGlassIngredientId}`
  | 'ing_coldMilk'
  | 'ing_iceCream'
  | 'ing_whippedCream'
  // Pastry bases & toppings
  | `base_${PreparedPastry['type']}`
  | 'glaze_pink'
  | 'glaze_chocolate'
  | 'glaze_caramel'
  | 'glaze_sprinkles'
  | `waffle_${WaffleTopping}`
  | `pizza_${PizzaToppingId}`
  // Station tabs & actions
  | `tab_${StationTab}`
  | 'act_blend'
  | 'act_warm'
  | 'act_bake'
  | 'act_tray'
  | 'act_serve'
  | 'act_clear'
  // Order builders
  | 'ord_want_female'
  | 'ord_want_male'
  | 'ord_want_anyutka'
  | 'ord_want_mariyka'
  | 'ord_want_sisters'
  | 'ord_and'
  | 'ord_takeaway'
  | 'ord_latte_art'
  | 'ord_traveler'
  | 'ord_secret'
  // Guided hints
  | 'hint_open_hot'
  | 'hint_open_cold'
  | 'hint_open_pastry'
  | 'hint_add'
  | 'hint_add_twice'
  | 'hint_put_tray'
  | 'hint_serve'
  | 'hint_clear'
  | 'hint_blend'
  | 'hint_whipped'
  | 'hint_warm'
  | 'hint_bake'
  | 'hint_next'
  // Gentle feedback & praises
  | 'err_no_coffee_puh'
  | 'err_no_coffee_mariyka'
  | 'err_try_again'
  | 'err_need_takeaway'
  | 'err_need_bake'
  | 'err_need_warm'
  | 'praise_female_1'
  | 'praise_female_2'
  | 'praise_male_1'
  | 'praise_sisters'
  | 'kids_mode_on'
  // 8 Mailbox letters voiced by characters
  | LetterVoiceClipId;

export const VOICE_CLIP_MANIFEST: VoiceClipSpec[] = [
  // --- 23 Drinks ---
  { id: 'drink_espresso', text: 'Еспресо', voice: 'female' },
  { id: 'drink_americano', text: 'Американо', voice: 'female' },
  { id: 'drink_espresso_macchiato', text: 'Макіато', voice: 'female' },
  { id: 'drink_cappuccino', text: 'Капучино', voice: 'female' },
  { id: 'drink_cappuccino_cinnamon', text: 'Капучино з корицею', voice: 'female' },
  { id: 'drink_latte', text: 'Лате', voice: 'female' },
  { id: 'drink_cinnamon_latte', text: 'Лате з корицею', voice: 'female' },
  { id: 'drink_babyccino', text: 'Бебічино', voice: 'female' },
  { id: 'drink_vanilla_milk_cloud', text: 'Молочна хмаринка', voice: 'female' },
  { id: 'drink_cocoa_marshmallow', text: 'Какао з маршмелоу', voice: 'female' },
  { id: 'drink_hot_chocolate', text: 'Гарячий шоколад', voice: 'female' },
  { id: 'drink_cinnamon_cocoa', text: 'Пряне какао', voice: 'female' },
  { id: 'drink_matcha_latte', text: 'Матча-Лате', voice: 'female' },
  { id: 'drink_golden_cocoa', text: 'Золоте какао Мур-Лате', voice: 'female' },
  { id: 'drink_traveler_mocha', text: 'Мокко мандрівника', voice: 'female' },
  { id: 'drink_starlight_cocktail', text: 'Зоряний коктейль Луни', voice: 'female' },
  { id: 'drink_strawberry_milkshake', text: 'Полуничний мілкшейк', voice: 'female' },
  { id: 'drink_vanilla_milkshake', text: 'Ванільний пломбір-шейк', voice: 'female' },
  { id: 'drink_kids_mojito', text: 'Дитячий Мохіто', voice: 'female' },
  { id: 'drink_sunrise', text: 'Коктейль Санрайз', voice: 'female' },
  { id: 'drink_orange_lemonade', text: 'Апельсиновий лимонад', voice: 'female' },
  { id: 'drink_berry_fizz', text: 'Полуничний лимонад', voice: 'female' },
  { id: 'drink_mint_orange_cooler', text: 'М’ятний цитрус', voice: 'female' },

  // --- 18 Pastries & Pizzas ---
  { id: 'pastry_croissant', text: 'Круасан', voice: 'female' },
  { id: 'pastry_warm_croissant', text: 'Теплий круасан', voice: 'female' },
  { id: 'pastry_chocolate_cookie', text: 'Печиво з шоколадом', voice: 'female' },
  { id: 'pastry_donut_pink', text: 'Пончик із рожевою глазур’ю', voice: 'female' },
  { id: 'pastry_donut_pink_sprinkles', text: 'Пончик із рожевою глазур’ю та посипкою', voice: 'female' },
  { id: 'pastry_donut_chocolate', text: 'Пончик із шоколадною глазур’ю', voice: 'female' },
  { id: 'pastry_donut_chocolate_sprinkles', text: 'Пончик із шоколадною глазур’ю та посипкою', voice: 'female' },
  { id: 'pastry_donut_caramel', text: 'Пончик із карамельною глазур’ю', voice: 'female' },
  { id: 'pastry_donut_caramel_sprinkles', text: 'Пончик із карамельною глазур’ю та посипкою', voice: 'female' },
  { id: 'pastry_waffle_honey', text: 'Медова бельгійська вафля', voice: 'female' },
  { id: 'pastry_waffle_berry', text: 'Бельгійська вафля з полуницею', voice: 'female' },
  { id: 'pastry_waffle_choco', text: 'Бельгійська вафля з шоколадом', voice: 'female' },
  { id: 'pastry_carrot_cake', text: 'Морквяний кекс', voice: 'female' },
  { id: 'pastry_pizza_margherita', text: 'Піца Маргарита', voice: 'female' },
  { id: 'pastry_pizza_mushroom', text: 'Грибна піца Лісова', voice: 'female' },
  { id: 'pastry_pizza_hawaiian', text: 'Піца Гавайська', voice: 'female' },
  { id: 'pastry_pizza_cheese_corn', text: 'Піца Сонячна сирна', voice: 'female' },
  { id: 'pastry_pizza_mur_late', text: 'Піца Фірмова Мур-Лате', voice: 'female' },

  // --- Ingredients ---
  { id: 'ing_espresso', text: 'Еспресо', voice: 'female' },
  { id: 'ing_hotWater', text: 'Гаряча вода', voice: 'female' },
  { id: 'ing_warmMilk', text: 'Тепле молоко', voice: 'female' },
  { id: 'ing_foam', text: 'Пишна пінка', voice: 'female' },
  { id: 'ing_cocoa', text: 'Какао', voice: 'female' },
  { id: 'ing_cinnamon', text: 'Кориця', voice: 'female' },
  { id: 'ing_marshmallow', text: 'Маршмелоу', voice: 'female' },
  { id: 'ing_matcha', text: 'Матча', voice: 'female' },
  { id: 'ing_ice', text: 'Лід', voice: 'female' },
  { id: 'ing_soda', text: 'Газована вода', voice: 'female' },
  { id: 'ing_orangeJuice', text: 'Апельсиновий сік', voice: 'female' },
  { id: 'ing_strawberrySyrup', text: 'Полуничний сироп', voice: 'female' },
  { id: 'ing_mint', text: 'Свіжа м’ята', voice: 'female' },
  { id: 'ing_lemon', text: 'Лимон', voice: 'female' },
  { id: 'ing_coldMilk', text: 'Холодне молоко', voice: 'female' },
  { id: 'ing_iceCream', text: 'Морозиво', voice: 'female' },
  { id: 'ing_whippedCream', text: 'Збиті вершки', voice: 'female' },

  // --- Pastry bases & toppings ---
  { id: 'base_croissant', text: 'Круасан', voice: 'female' },
  { id: 'base_cookie', text: 'Печиво', voice: 'female' },
  { id: 'base_donut', text: 'Пончик', voice: 'female' },
  { id: 'base_waffle', text: 'Бельгійська вафля', voice: 'female' },
  { id: 'base_carrot_cake', text: 'Морквяний кекс', voice: 'female' },
  { id: 'base_pizza', text: 'Міні-піца', voice: 'female' },
  { id: 'glaze_pink', text: 'Рожева глазур', voice: 'female' },
  { id: 'glaze_chocolate', text: 'Шоколадна глазур', voice: 'female' },
  { id: 'glaze_caramel', text: 'Карамельна глазур', voice: 'female' },
  { id: 'glaze_sprinkles', text: 'Кольорова посипка', voice: 'female' },
  { id: 'waffle_honey', text: 'Золотий мед', voice: 'female' },
  { id: 'waffle_berry', text: 'Полуничний джем', voice: 'female' },
  { id: 'waffle_chocolate', text: 'Шоколадний соус', voice: 'female' },
  { id: 'pizza_cheese', text: 'Тертий сир', voice: 'female' },
  { id: 'pizza_tomato', text: 'Соковиті томати', voice: 'female' },
  { id: 'pizza_basil', text: 'Листочки базиліку', voice: 'female' },
  { id: 'pizza_mushrooms', text: 'Грибочки', voice: 'female' },
  { id: 'pizza_pineapple', text: 'Солодкий ананас', voice: 'female' },
  { id: 'pizza_corn', text: 'Сонячна кукурудза', voice: 'female' },

  // --- Station Tabs & Actions ---
  { id: 'tab_hot', text: 'Кава та какао', voice: 'female' },
  { id: 'tab_cold', text: 'Дитячі коктейлі', voice: 'female' },
  { id: 'tab_pastry', text: 'Випічка і піца', voice: 'female' },
  { id: 'act_blend', text: 'Збиваємо в блендері!', voice: 'child' },
  { id: 'act_warm', text: 'Гріємо круасан у пічці!', voice: 'female' },
  { id: 'act_bake', text: 'Печемо піцу в пічці!', voice: 'female' },
  { id: 'act_tray', text: 'Ставимо на тацю!', voice: 'child' },
  { id: 'act_serve', text: 'Подаємо замовлення!', voice: 'child' },
  { id: 'act_clear', text: 'Очищено!', voice: 'female' },

  // --- Order Builders ---
  { id: 'ord_want_female', text: 'Привіт! Приготуй мені, будь ласка:', voice: 'female' },
  { id: 'ord_want_male', text: 'Привіт! Зроби мені, будь ласка:', voice: 'male' },
  { id: 'ord_want_anyutka', text: 'Привіт! Це Анютка! Приготуй мені, будь ласка:', voice: 'female' },
  { id: 'ord_want_mariyka', text: 'Привітик! Це Марійка! Зроби мені, будь ласка:', voice: 'child' },
  { id: 'ord_want_sisters', text: 'Ура! Ми прийшли вдвох! Приготуй нам, будь ласка:', voice: 'child' },
  { id: 'ord_and', text: 'і ще', voice: 'female' },
  { id: 'ord_takeaway', text: 'із собою зі стікером!', voice: 'female' },
  { id: 'ord_latte_art', text: 'І намалюй щось гарненьке на пінці!', voice: 'female' },
  { id: 'ord_traveler', text: 'Привіт! Я Котик-мандрівник! Пригости мене будь-яким смаколиком просто так!', voice: 'male' },
  { id: 'ord_secret', text: 'Приготуй мені ваш секретний фірмовий напій дня!', voice: 'female' },

  // --- Step-by-Step Guided Voice Hints ---
  { id: 'hint_open_hot', text: 'Натисни внизу Кава та какао!', voice: 'female' },
  { id: 'hint_open_cold', text: 'Натисни внизу Дитячі коктейлі!', voice: 'female' },
  { id: 'hint_open_pastry', text: 'Натисни внизу Випічка і піца!', voice: 'female' },
  { id: 'hint_add', text: 'Додай:', voice: 'female' },
  { id: 'hint_add_twice', text: 'Натисни двічі:', voice: 'female' },
  { id: 'hint_put_tray', text: 'Готово! Натисни зелену кнопку На тацю!', voice: 'female' },
  { id: 'hint_serve', text: 'Усе на таці! Натисни рожеву кнопку Подати!', voice: 'female' },
  { id: 'hint_clear', text: 'Ой, є зайвий інгредієнт! Натисни Очистити і спробуй ще раз!', voice: 'female' },
  { id: 'hint_blend', text: 'Усе в блендері! Натисни Збити!', voice: 'female' },
  { id: 'hint_whipped', text: 'Тепер додай зверху Збиті вершки!', voice: 'female' },
  { id: 'hint_warm', text: 'Натисни Підігріти в пічці!', voice: 'female' },
  { id: 'hint_bake', text: 'Натисни Спекти в пічці!', voice: 'female' },
  { id: 'hint_next', text: 'Молодець! Натисни Наступний гість!', voice: 'child' },

  // --- Errors & Praises ---
  { id: 'err_no_coffee_puh', text: 'Няв! Мені мама каву ще не дозволяє!', voice: 'child' },
  { id: 'err_no_coffee_mariyka', text: 'Хі-хі! Я ще маленька, каву мені не можна!', voice: 'child' },
  { id: 'err_try_again', text: 'Ой, трошки не те! Подивись на картинки-підказки і спробуй ще раз!', voice: 'female' },
  { id: 'err_need_takeaway', text: 'Спакуй, будь ласка, напій у стаканчик із собою зі стікером!', voice: 'female' },
  { id: 'err_need_bake', text: 'Ой, піцу ще треба спекти в міні-пічці!', voice: 'female' },
  { id: 'err_need_warm', text: 'Ой, круасан ще холодний! Підігрій його в пічці!', voice: 'female' },
  { id: 'praise_female_1', text: 'Ура! Як смачно! Дякую!', voice: 'child' },
  { id: 'praise_female_2', text: 'Мурр! Просто чарівно! Ти супер-бариста!', voice: 'female' },
  { id: 'praise_male_1', text: 'Браво! Неймовірно смачно! Дякую!', voice: 'male' },
  { id: 'praise_sisters', text: 'Ой, як смачно вдвох! Дякуємо, обіймаємо!', voice: 'child' },
  { id: 'kids_mode_on', text: 'Привіт! Дитячий режим із голосом і картинками-підказками увімкнено!', voice: 'child' },

  // --- 8 Mailbox Letters (Character-voiced MP3s!) ---
  { id: 'letter_welcome_marzipan', text: 'Муррр-привіт, головна бариста! Я так радий, що ми відкрили Мур-Лате разом! Коли буде вільна хвилинка — зазирни в мій куточок із клубочком або повісь на стіну власний малюнок. Обіймаю лапкою!', voice: 'male' },
  { id: 'letter_puh_cocoa', text: 'Про найсмачніше какао на світі. Дякую, що завжди пам’ятаєш — мені ще рано пити каву, але твоє тепле какао з маршмелоу робить мій день схожим на пухнасту хмаринку! До зустрічі в кав’ярні!', voice: 'child' },
  { id: 'letter_sofiya_stories', text: 'Затишок біля вікна. Я облетіла чимало містечок, але ніде не пахне так затишно корицею й свіжою випічкою, як у Мур-Лате. Твоя кав’ярня — справжня маленька казка!', voice: 'female' },
  { id: 'letter_miya_garden', text: 'Хрумка подяка з галявини. Після твоїх ягідних коктейлів і випічки я бігаю ще швидше! Якщо намалюєш картину на стіну кав’ярні — я обов’язково помилуюсь нею під час наступного візиту!', voice: 'child' },
  { id: 'letter_marsel_mystery', text: 'Таємнича знахідка у старій книзі. Дорога бариста! Перебираючи старовинні книжки, я знайшов потертий аркуш із легендарним рецептом Мур-Лате, але слова на ньому стерлися! Зазирни в Історії — розгадаймо цю загадку разом!', voice: 'male' },
  { id: 'letter_traveler_postcard', text: 'Лист із лісової стежини. Доброта зігріває краще за найгарячіший чай. Дякую, що пригощаєш мандрівників від щирого серця — я ще обов’язково принесу тобі дивовижні стікери з далеких доріг!', voice: 'male' },
  { id: 'letter_luna_stars', text: 'Сузір’я над твоєю кав’ярнею. Щовечора я дивлюся на теплі віконця Мур-Лате і придумую нові сузір’я на честь твоїх смачних напоїв! Одного дня ми точно влаштуємо тут вечір падаючих зірок!', voice: 'female' },
  { id: 'letter_warm_heart', text: 'Ти — чарівна хазяйка кав’ярні! У кожній чашці лате-арту, кожному стікері та кожному малюнку на стіні відчувається твоя фантазія й доброта. Пишаємося тобою — твори ще більше маленьких чудес!', voice: 'female' },
];

export const VOICE_CLIP_TEXT: Record<VoiceClipId, string> = Object.fromEntries(
  VOICE_CLIP_MANIFEST.map((c) => [c.id, c.text])
) as Record<VoiceClipId, string>;

const LETTER_CLIP_IDS = new Set<string>([
  'letter_welcome_marzipan',
  'letter_puh_cocoa',
  'letter_sofiya_stories',
  'letter_miya_garden',
  'letter_marsel_mystery',
  'letter_traveler_postcard',
  'letter_luna_stars',
  'letter_warm_heart',
]);

export function getLetterVoiceClip(letterId: string): LetterVoiceClipId | null {
  return LETTER_CLIP_IDS.has(letterId) ? (letterId as LetterVoiceClipId) : null;
}

export function getHotIngredientClip(id: HotIngredientId): VoiceClipId {
  return `ing_${id}`;
}

export function getTallIngredientClip(id: TallGlassIngredientId): VoiceClipId {
  return `ing_${id}`;
}

export function getBlenderIngredientClip(id: BlenderIngredientId): VoiceClipId {
  return `ing_${id}`;
}

export function getDonutGlazeClip(glaze: DonutGlaze): VoiceClipId | null {
  if (glaze === 'none') return null;
  return `glaze_${glaze}`;
}
