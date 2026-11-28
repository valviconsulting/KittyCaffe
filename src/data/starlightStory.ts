import type {
  StarlightDay1ChoiceId,
  StarlightDay2ChoiceId,
  StarlightStoryRole,
} from '../types/game';

export const STARLIGHT_FINALE_BONUS_COINS = 50;
export const STARLIGHT_STORY_DAYS = 3;

export interface StarlightDialogueChoice<T extends string> {
  id: T;
  emoji: string;
  label: string;
  guestReply: string;
  callbackMemory: string;
  commemorativeLabel: string;
}

export const STARLIGHT_DAY1_CHOICES: StarlightDialogueChoice<StarlightDay1ChoiceId>[] =
  [
    {
      id: 'cup_wishes',
      emoji: '💌',
      label: 'Теплі запрошення на стаканчиках!',
      guestReply:
        'Ой, яка чудова ідея — наклеїти зірочки й написати теплі запрошення прямо на стаканчиках «із собою»! Зробиш для першого запрошення «Полуничний мілкшейк» із собою та «Печиво з шоколадом»?',
      callbackMemory: 'ідею із запрошеннями-побажаннями на стаканчиках',
      commemorativeLabel: 'іменні стаканчики-запрошення',
    },
    {
      id: 'constellations',
      emoji: '✨',
      label: 'Вигадати кожному сузір’я!',
      guestReply:
        'Ох, аж хвостик затремтів від радості! Кожен друг отримає власне сузір’я на нашому вечорі! Приготуй для першого запрошення «Полуничний мілкшейк» із собою і «Печиво з шоколадом»!',
      callbackMemory: 'ідею вигадати власне сузір’я для кожного друга',
      commemorativeLabel: 'іменні сузір’я для всіх друзів',
    },
    {
      id: 'sweet_treats',
      emoji: '🍓',
      label: 'Покликати на солодкий коктейль!',
      guestReply:
        'Так, перед ягідним частуванням у «Мур-Лате» ніхто не встоїть! Зберімо перше солодке запрошення «із собою» — «Полуничний мілкшейк» та «Печиво з шоколадом»!',
      callbackMemory: 'солодке запрошення на ягідний вечір',
      commemorativeLabel: 'солодке зоряне частування',
    },
  ];

export const STARLIGHT_DAY2_CHOICES: StarlightDialogueChoice<StarlightDay2ChoiceId>[] =
  [
    {
      id: 'fox_constellation',
      emoji: '🦊',
      label: '«Сузір’я Лисички Луни»',
      guestReply:
        'Юхуу! «Сузір’я Лисички Луни» — Луна точно розчулиться до сліз радості! Приготуй для наступного запрошення «Дитячий Мохіто» із собою — побіжу передам його Софії й Персику!',
      callbackMemory: '«Сузір’я Лисички Луни»',
      commemorativeLabel: 'Сузір’я Лисички Луни',
    },
    {
      id: 'cat_constellation',
      emoji: '🐱',
      label: '«Сузір’я Сплячого Марципана»',
      guestReply:
        'Ха-ха, як мило — «Сузір’я Сплячого Марципана»! Аж вушка танцюють! Зроби мені «Дитячий Мохіто» із собою, і я рознесу запрошення по всій галявині!',
      callbackMemory: '«Сузір’я Сплячого Марципана»',
      commemorativeLabel: 'Сузір’я Сплячого Марципана',
    },
    {
      id: 'cup_constellation',
      emoji: '☕',
      label: '«Сузір’я Затишної Чашки»',
      guestReply:
        'Ой, як тепло звучить — «Сузір’я Затишної Чашки»! Справжній символ «Мур-Лате»! Зроби мені «Дитячий Мохіто» із собою, і я покличу всіх друзів на завтрашній Зорепад!',
      callbackMemory: '«Сузір’я Затишної Чашки»',
      commemorativeLabel: 'Сузір’я Затишної Чашки',
    },
  ];

export const VALID_STARLIGHT_ROLES: StarlightStoryRole[] = [
  'starlight_day1_luna',
  'starlight_day2_miya',
  'starlight_day2_marsel',
  'starlight_day3_finale',
];

export const VALID_STARLIGHT_DAY1_CHOICES: StarlightDay1ChoiceId[] = [
  'cup_wishes',
  'constellations',
  'sweet_treats',
];

export const VALID_STARLIGHT_DAY2_CHOICES: StarlightDay2ChoiceId[] = [
  'fox_constellation',
  'cat_constellation',
  'cup_constellation',
];

export function getStarlightDay1ChoiceMeta(
  choice: StarlightDay1ChoiceId | null
): StarlightDialogueChoice<StarlightDay1ChoiceId> | null {
  if (!choice) return null;
  return STARLIGHT_DAY1_CHOICES.find((c) => c.id === choice) ?? null;
}

export function getStarlightDay2ChoiceMeta(
  choice: StarlightDay2ChoiceId | null
): StarlightDialogueChoice<StarlightDay2ChoiceId> | null {
  if (!choice) return null;
  return STARLIGHT_DAY2_CHOICES.find((c) => c.id === choice) ?? null;
}

export function getStarlightGreeting(
  role: StarlightStoryRole,
  day1Choice: StarlightDay1ChoiceId | null,
  day2Choice: StarlightDay2ChoiceId | null
): string {
  if (role === 'starlight_day1_luna') {
    const picked = getStarlightDay1ChoiceMeta(day1Choice);
    if (picked) return picked.guestReply;
    return 'Тссс… За два дні над містечком пролетить справжній Зорепад! Я дуже мрію запросити всіх друзів у «Мур-Лате», але трохи соромлюся… Як нам краще їх покликати?';
  }

  if (role === 'starlight_day2_miya') {
    const picked2 = getStarlightDay2ChoiceMeta(day2Choice);
    if (picked2) return picked2.guestReply;
    const day1Mem = getStarlightDay1ChoiceMeta(day1Choice);
    const callback = day1Mem
      ? `Луна в захваті від твоєї ${day1Mem.callbackMemory}! `
      : '';
    return `Скок-поскок! ${callback}Усі друзі вже збираються на завтрашній Зорепад! Як назвемо головне сузір’я над нашою кав’ярнею?`;
  }

  if (role === 'starlight_day2_marsel') {
    const day2Mem = getStarlightDay2ChoiceMeta(day2Choice);
    const constRef = day2Mem
      ? ` на честь ${day2Mem.callbackMemory}`
      : ' для нашого вечора зірок';
    return `Добридень! Я приніс свій старовинний латунний телескоп${constRef} — завтра поставимо його прямо на стійці! А поки зроби мені «Лате» й «Теплий круасан» для натхнення!`;
  }

  // starlight_day3_finale
  const day2Mem = getStarlightDay2ChoiceMeta(day2Choice);
  const skyTag = day2Mem ? ` під нашим ${day2Mem.callbackMemory}` : '';
  return `Подивись у вікно — почався справжній Зорепад${skyTag}!! Усі друзі в захваті! Приготуй мій омріяний «Зоряний коктейль Луни» (Лід + Газована вода + Апельсиновий сік + Полуничний сироп + М’ята)!`;
}

export function getStarlightPraise(
  role: StarlightStoryRole,
  day2Choice: StarlightDay2ChoiceId | null
): string {
  if (role === 'starlight_day1_luna') {
    return 'Дякую за підтримку! Я вже не соромлюся — завтра Мія та Марсель допоможуть зібрати всіх друзів!';
  }
  if (role === 'starlight_day2_miya') {
    return 'Ура! Біжу передавати зоряні запрошення — завтра небо над «Мур-Лате» засяє!';
  }
  if (role === 'starlight_day2_marsel') {
    return 'Бездоганно! Телескоп уже відполірований до блиску — завтра зустрічаємо Зорепад!';
  }
  const day2Mem = getStarlightDay2ChoiceMeta(day2Choice);
  const nameNote = day2Mem ? ` під ${day2Mem.callbackMemory}` : '';
  return `ВАУ!! «Зоряний коктейль Луни» сяє немов падаюча зірка${nameNote}! Дякую за найчарівнішу ніч — тримай +50 🐟, мій телескоп і Зорепад у вікні назавжди!`;
}

export const STARLIGHT_EVENING_NOTES = {
  day1: 'Зоряна ніч (День 1/3): ми підтримали сором’язливу Лисичку Луну й надіслали перше зоряне запрошення друзям!',
  day2: 'Зоряна ніч (День 2/3): Мія рознесла запрошення, а Марсель приніс латунний телескоп! Завтра за вікном спалахне Зорепад!',
  day3Solved: (day2Choice: StarlightDay2ChoiceId | null) => {
    const picked = getStarlightDay2ChoiceMeta(day2Choice);
    const suffix = picked ? ` під ${picked.callbackMemory}` : '';
    return `Над «Мур-Лате» пролетів чарівний Зорепад${suffix}! Усі друзі підняли келихи «Зоряного коктейлю Луни»!`;
  },
};
