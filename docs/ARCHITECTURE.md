# Архітектура проєкту «Мур-Лате 2.0» (`KittyCaffe`)

> Документ описує актуальну технічну архітектуру **«Мур-Лате 2.0: Жива Сімейна Кав’ярня»**, доменні інваріанти, модель збереження даних, контракти верстки, офлайн PWA та процес мультиагентної розробки в **Google Antigravity**.

---

## 1. Продуктові інваріанти

1. **Цільова аудиторія**: дві сестрички — **Марійка (~5–6 років, без читання, «Дитячий режим» із голосом і великими картинками-підказками)** та **Анютка (~9 років, власниця кав’ярні)** на ПК, планшеті та мобільному PWA.
2. **Затишний ігролад без стресу**: жодних таймерів, штрафів чи стану програшу — лише теплі реакції, м’які підказки та щирі нагороди.
3. **Мова**: 100% тепла природна українська мова в інтерфейсі, рецептах, діалогах, листах, підказках і озвучці.
4. **Художня система («Затишна книжкова реалістичність» / Cozy Storybook Realism)**:
   - Теплий папір `#FAF4E8`, темно-коричневі контури `#5A3E32` (ніколи не різкий `#000000`), медово-дерев’яна стійка, пастельна шавлія `#BFD8C4` і теплі золотисті акценти.
   - Шрифти: `Comfortaa` (інтерфейс) + `Caveat` (рукописні заголовки й крейдяна дошка).
   - Реалістичні локальні ілюстрації інтер’єру (`bg-cafe`), квітучої тераси з гліциніями (`bg-terrace`), садка на підвіконні з гліциніями (`bg-garden`), 5 поз Марципана (`sleeping`, `awake`, `wave`, `happy`, `oops`) та портретів гостей у форматах `.webp` + `.png` (із безшовним inline-SVG fallback).
5. **Офлайн-автономність (PWA)**: жодних зовнішніх бекендів; усі ілюстрації (інтер’єр, тераса, садок, гості, 5 поз Марципана + 50 реалістичних прозорих спрайтів інгредієнтів, випічки, напоїв, гардероба та декору) лежать у `public/assets/`, усі 164 модульні аудіокліпи озвучки в `public/audio/voice/`, усі SFX + музична скринька синтезуються локально через Web Audio API (`src/services/sound.ts`), а Service Worker (`public/sw.js`, `mur-late-pwa-v5`) кешує застосунок і ресурси для гри без інтернету.

---

## 2. Технологічний стек

| Шар | Технологія | Призначення |
| :--- | :--- | :--- |
| UI Framework | React `19.3` + TypeScript `~7.0` | Компонентна архітектура, сувора типізація |
| Build & Dev | Vite `8.3` (`@vitejs/plugin-react`) | Миттєвий HMR, code-splitting модалок (`React.lazy`) і production-збірка |
| Styling | Tailwind CSS `4.3` (`@tailwindcss/vite`) + `src/index.css` | Адаптивна верстка (`390px–1920px`), тактильна 3D-дерев’яна стійка |
| Animation | Framer Motion `14.14` | Пружні натискання, дихання персонажів, анімація качалки тіста, `MotionConfig reducedMotion="user"` |
| Audio & Voice | Web Audio API (`sound.ts`) + Studio Voice (`voice.ts`) | Усі SFX (дзвіночок, пар, молоко, блендер, пічка, розкатування тіста, хрумкіт, щіточка, муркотіння) + 164 студійні українські MP3-кліпи (`scripts/generate-voice.py`) |
| Offline PWA | `public/sw.js` + `public/manifest.webmanifest` | Network-first для навігації (`index.html`), stale-while-revalidate для асетів, голосу та шрифтів (сумісний із `/` і `/KittyCaffe/`) |
| Persistence | `localStorage` (`src/services/storage.ts`) | Ключ `mur_late_save_v1` із безпечною міграцією й allowlist-санітизацією старих збережень (`v1`–`v4+`) |
| Quality | `oxlint` + `tsc -b` + `tests/domain.test.mts` | Статичний аналіз (0 попереджень/помилок), перевірка типів, доменні тести |

---

## 3. Схема модулів і потоків даних

```mermaid
flowchart TD
  Main["src/main.tsx (+ Production SW registration)"] --> App["src/App.tsx (Root State & Orchestration)"]
  Storage["src/services/storage.ts (localStorage)"]
  Sound["src/services/sound.ts (Web Audio SFX + Music Box)"]
  Voice["src/services/voice.ts (164 Studio MP3s)"]
  Domain["src/data/* (recipes, guests, dialogues, livingFriendship, shop, customFriend, stickers, weather)"]
  Utils["src/utils/* (guidedHints, garden, marzipanLife, orderRandomizer)"]
  Types["src/types/game.ts (Shared Domain Contracts)"]

  TopBar["components/cafe/TopBar.tsx"]
  Hall["components/cafe/CafeHallScene.tsx (Hall + Wisteria Terrace)"]
  Stations["components/stations/* (Hot, Cold, Tactile Pastry/Pizza, Tabs)"]
  Modals["components/modals/* (Lazy-loaded Modals: Garden, Marzipan Room, Vanity Fitting Room, Custom Friend, Stories, etc.)"]
  Svgs["components/svg/* (Drinks, Pastries, Wardrobe, Decor, Weather, Custom Friend Avatar)"]

  App <--> Storage
  App --> Sound
  App --> Voice
  App --> Domain
  App --> Utils
  Domain --> Types
  Utils --> Types
  App --> TopBar
  App --> Hall
  App --> Stations
  App --> Modals
  Hall --> Svgs
  Stations --> Svgs
  Modals --> Svgs
```

### Ключові підсистеми «Мур-Лате 2.0»

- **Живий Марципан і «Куточок Марципана»**:
  - 5 ілюстрованих поз (`sleeping`, `awake`, `wave`, `happy`, `oops`) із єдиним вирівнюванням по вушках (`640×560`, `aspect-[8/7]`) та позо-залежними якорями `POSE_ANCHORS` у `MarzipanAccessoriesSvg.tsx`.
  - Інтерактивний сонячний метелик на стійці (`+1 🐟`) і кімнатка-тамагочі (`MarzipanCareModal.tsx`) із 3 шкалами радості (`Ситість`, `Веселощі`, `Ніжність` → подарунок `+10 🐟`), годуванням із мисочки та 3 картинковими міні-іграми (`Клубочок`, `Промінчик`, `Щіточка`).
- **Реалістична Літня Тераса та Садок із гліциніями**:
  - Перемикач зони `cafeArea: 'hall' | 'terrace'` у `CafeHallScene.tsx` із реалістичною перголою з гліциніями (`bg-terrace.webp`), живим шаром погоди поверх тераси й автоматичним приховуванням кімнатного настінного декору надворі.
  - «Затишний садок на підвіконні» (`WindowsillGardenModal.tsx`, `src/utils/garden.ts`) із реалістичним вікном у сад гліциній (`bg-garden.webp`), 4 теракотовими горщиками (`м’ята`, `суничка`, `ромашка`, `томати чері`) без в’янення та бонусом `+5 🐟` («Свіжий урожай»).
- **Тактильна міні-пекарня з тістом**:
  - У `PastryStation.tsx` для піци, печива й круасана додано тактильне розкатування тіста (кнопка `🪵 Розкачати` / тап по тарілочці) з анімованою дерев’яною качалкою, хмарками борошна `☁️✨`, відзнакою `✨ Пишне!` та Web Audio звуком `playDoughRoll()`.
- **Майстерня «Створи свого друга»**:
  - `CustomFriendModal.tsx` + `CustomFriendAvatarSvg.tsx` + `src/data/customFriend.ts` дозволяють дитині створити власного пухнастого гостя (вид, колір шерсті, очі, аксесуар, ім’я), який гарантовано завітає наступним гостем у кав’ярню (з 0% кофеїну для безпеки).
- **Примірочна з дзеркалом і розширений Магазин**:
  - `ShopModal.tsx` із голлівудським дзеркалом, перемикачем поз Марципана (`👀 Сидить`, `👋 Махає`, `😻 Радіє`), 9 аксесуарами гардероба та 6 декорами кав’ярні.
- **Розумний рандом і багаті діалоги**:
  - Shuffle-bag анти-повтор (`src/data/guests.ts`) виключає останніх гостей, напої й десерти, поєднуючись із ×5 розширеною базою живих українських реплік (`src/data/dialogues.ts`) і компліментів інтер’єру (`src/data/livingFriendship.ts`).

---

## 4. Архітектура стану та збереження

### Постійний стан (`CafeSaveState`, `localStorage` ключ `mur_late_save_v1`)
Автоматично зберігається через `useEffect` у `App.tsx`:
- **Прогрес і налаштування**: `coins`, `servedCount`, `weather`, `cafeArea`, `muted`, `kidsMode`, `musicBoxPlaying`, `travelerVisits`.
- **Дружба й історії**: `friendship`, `completedStories`, `mailboxReadIds`, `wallArtGallery`, `dayJournal`.
- **Марципан і Магазин**: `marzipanMood` / `careProgress`, `ownedAccessories` (до 9), `equippedAccessories` (`head`, `eyes`, `neck`), `ownedDecor` (до 6), `enabledDecor`, `unlockedRecipes` (`matcha_latte`, `carrot_cake`).
- **Садок і Власний друг**: `gardenState` (4 рослини + `harvestStock` + `totalHarvested`), `customFriend` (`species`, `furColor`, `eyeStyle`, `accessory`, `name`).
- **Творчі механіки**: `secretDrink`, `unlockedRareStickers`.
- **Гарантії `storage.ts`**: будь-які пошкоджені або застарілі (`v1`/`v2`/`v3`) JSON-дані безпечно мігруються та проходять allowlist-санітизацію без втрати монет, колекцій чи рецептів.

---

## 5. Ключові технічні інваріанти (не порушувати!)

1. **StrictMode-безпечна генерація замовлень**:
   - `generateOrder()` ніколи не викликається всередині функціонального апдейтера `setOrder((prev) => ...)` — переходи обчислюються один раз через ref-и, після чого синхронно комітяться `order` і `speechText`.
2. **Безкофеїнове правило**:
   - `Кошеня Пух`, `Марійка`, `Анютка`, `Сестрички` та `Власний друг` ніколи не замовляють еспресо (включаючи Секретний напій дня з еспресо); подача еспресо Пуху запускає м’яку реакцію `isPuhCoffeeReject`.
3. **Незалежність від порядку інгредієнтів**:
   - Валідація гарячих напоїв, коктейлів, мілкшейків і секретних напоїв не залежить від порядку додавання інгредієнтів.
4. **Контракт верстки без накладань і обрізань**:
   - `TopBar` завжди фізично **над** сценою і тримається в **1 рядок** від `390px` до `1920px`.
   - Усередині всіх карток станцій: **заборонено `content-center` на сітках кнопок**; структура строго `flex flex-col` -> заголовок (`shrink-0 z-10`) + сітка (`flex-1 min-h-0`).
   - На `1366×720`, `1536×740`, `768×1024`, `390×844`: `0` горизонтального скролу, `button.top >= header.bottom`, `element.bottom <= card.bottom - 4`.
5. **Точна прив’язка гардероба Марципана**:
   - Усі 5 поз Марципана мають пропорції `640×560` (`aspect-[8/7]`) із вирівняними вушками; контейнер спільно тримає спрайт і `<MarzipanAccessoriesOverlaySvg viewBox="0 0 640 560" />`.
6. **Безпека секретів та гігієна Fast Refresh**:
   - API-ключі (`ELEVENLABS_API_KEY`) ніколи не комітяться в git (`KEY_LEAKS=0`).
   - Жодних експортів не-компонентів із `.tsx`-файлів (`oxlint` `react/only-export-components`).

---

## 6. Мультиагентна модель оркестрації (Google Antigravity)

| Роль | Рекомендована модель | Зона відповідальності |
| :--- | :--- | :--- |
| **Оркестратор / Архітектор** | `Gemini 4 Neon xHigh` або `Gemini 4 Carbon` | Системний дизайн, тріаж зовнішнього аудиту, декомпозиція задач, інтеграційне рев’ю, фінальний приймальний гейт |
| **Виконавець (Complex / Core)** | `Gemini 4 Carbon` | Рефакторинг стану, бізнес-логіка, міграції `storage.ts`, Web Audio, типізація, PWA |
| **Виконавець (Scoped / UI / QA)** | `Gemini 4 Hydrogen` | Ізольовані UI-правки, SVG, локалізація, тести, документація |
| **Незалежний аудитор** | `ChatGPT Sol 6.2` | Зовнішня незалежна оцінка коду й архітектури (`docs/AUDITS.md`) |
