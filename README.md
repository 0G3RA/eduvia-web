# eduvia-web

Статичний сайт для `geteduvia.com`. Тимчасово хоститься на GitHub Pages і віддає юридичні
документи за тими самими шляхами, на які посилаються App Store і самі документи:

| Маршрут | Документ |
| --- | --- |
| `/` | лендінг українською (`templates/landing.html` + `content/landing.uk.json`) |
| `/privacy/` | Privacy Policy (EN) |
| `/privacy/de/` | Datenschutzerklärung (DE) |
| `/terms/` | Terms of Use (EN) |
| `/terms/de/` | Nutzungsbedingungen (DE) |
| `/impressum/` | Impressum (§ 5 DDG, лише німецькою) |
| `/third-party-notices/` | Open-source компоненти |
| `/delete-account/`, `/delete-account/de/` | видалення акаунта (форма шле на API) |
| `/contact/`, `/contact/de/` | контакт (форма шле на API) |

## Як оновити документи

Джерело правди — markdown у `content/`. Замінити файл, закомітити, запушити:
GitHub Action перебудує і задеплоїть сайт сам.

Перед публікацією заповнити плейсхолдери `[YYYY-MM-DD]` (Effective Date / Gültig ab /
Last updated) у всіх файлах `content/`.

## Локальна збірка

```bash
npm install
npm run build     # генерує dist/
npm run serve     # локальний перегляд
```

Збірка: `build.mjs` рендерить markdown через `marked` у спільну оболонку юридичних сторінок,
а лендінг збирає з `templates/landing.html` (плейсхолдери `{{ключ}}`, частини в `templates/partials/`)
і словника `content/landing.<мова>.json`. Стилі `assets/style.css`, скрипт `assets/site.js`,
шрифт Manrope лежить у `assets/fonts/` (жодних зовнішніх запитів). Жодного фреймворка.

- Ціни і пробний період: `PRICES` і `TRIAL_DAYS` у `build.mjs` (формат за локаллю: "9,99 €", англійською "€9.99").
- Мови лендінгу: список `LANGS` у `build.mjs`; мова збирається, лише коли є `content/landing.<код>.json`
  з усіма ключами з `landing.uk.json`. `/` = uk, інші на `/<код>/`, сербська `/sr/` з `lang="sr-Latn"`.
- Cookies і Meta Pixel: `META_PIXEL_ID` у `build.mjs`. Поки він порожній, банера, `cookies.js` і коду Meta
  немає. З ID банер з'являється, а піксель вантажиться лише після згоди на аналітику.

## Сайт v2

Контракт: `docs/site-v2/SPEC.md` (борди в `docs/site-v2/boards/`). v2 збирається тим самим `build.mjs`
поряд зі старим сайтом; старі сторінки не змінюються, доки v2-сторінка не займе їхній маршрут.
Мова збирається, коли в `content/site/<код>/` є всі ключі `common.json` і `phones.json`, що й в
українських; кожна сторінка мови будується, коли її JSON має всі ключі українського. Мова без v2
лишається на старому лендінгу `/<код>/`. Посилання шапки/футера на сторінку, якої ще немає в цій
мові, ведуть на українську (збірка пише їх у лог), перемикач мов веде на ту саму сторінку іншою
мовою або на головну тієї мови. 404 лише українська (GitHub Pages віддає тільки кореневий
`404.html`). Legal-сторінки беруть оболонку `en`/`de` за мовою документа, коли ця мова зібрана,
інакше українську.

Як додати сторінку (`build.mjs` не редагувати):

1. `templates/v2/pages/<name>.page.json`: маніфест.
   ```json
   { "route": "/talk/", "title": "{{page.metaTitle}}", "description": "{{page.lead}}", "cta": true }
   ```
   Жодного людського тексту в маніфесті: заголовок і опис беруться з JSON сторінки
   (`metaTitle`, за потреби `metaDescription`), інакше інші мови отримають український `<title>`.
   Необов'язкові поля: `template` (інша назва html), `noPixel` (сторінка з формою: Meta Pixel не
   вантажиться ніколи), `noindex`, `ogImage` (шлях від кореня сайту), `dev` (будується лише з
   `V2_DEV=1`, не в sitemap), `collection` (див. нижче). `title`/`description` можуть містити
   `{{page.…}}`. Маршрут `/` отримує мовний редирект і hreflang старого лендінгу.
2. `templates/v2/pages/<name>.html`: тіло сторінки від героя до останньої секції. Шапка стоїть
   усередині героя, тому сторінка сама вставляє `{{> header}}`; один елемент з `id="main"`
   (ціль посилання «Перейти до змісту»). Фінальний CTA (`"cta": true`), футер, мобільне меню і
   cookie-банер додає `templates/v2/layout.html`.
3. `content/site/uk/<name>.json`: тексти сторінки як `{{page.ключ}}`; спільні в
   `content/site/uk/common.json` як `{{common.ключ}}`. Значення вставляються як HTML (без
   екранування), відсутній ключ ламає збірку. У рядках працюють `{annualTotal}`, `{perMonth}`,
   `{monthly}`, `{save}`, `{trialDays}` (з `PRICES`/`TRIAL_DAYS`).
4. `assets/v2/pages/<name>.css`: стилі лише цієї сторінки, кожен селектор під `.pg-<name>`.
   Збірка склеює `tokens.css` + `base.css` + `phones.css` + `pages/*.css` в один
   `assets/v2/site.css`, тому `url(...)` у будь-якому файлі пишеться відносно `assets/v2/`.
   Нові значення кольорів, тіней, радіусів лише в `assets/v2/tokens.css`.

Що доступно в шаблонах:
- Посилання `{{$.home}}`, `{{$.to.<key>}}` для `talk practice words progress exam pricing about help guides
  schools compare download` і legal `privacy terms delete impressum notices`; `{{$.dl}}` (куди веде
  «Завантажити» в шапці: `#download` на головній, інакше `/download/`), `{{$.appStore}}`,
  `{{$.googlePlay}}`, `{{$.mail}}`, ціни `{{$.priceMonthly}}`, `{{$.priceAnnualTotal}}`,
  `{{$.pricePerMonth}}`, `{{$.save}}`, `{{$.trialDays}}`.
- Партіали `templates/v2/partials/`: `header`, `hero-glows`, `cta`, `footer`, `form-states`
  (картки «Надіслано»/«Не вдалося», `hidden`, атрибути `data-form-state="ok|err"`, кнопка
  `data-form-retry`), іконки `i-arrow` `i-arrow16` `i-chevron` `i-close` `i-burger` `i-cookie`.
- Класи `assets/v2/base.css`: `.hero` + `.g-lilac|peach|sand|sky|mint|green`, `.hero-in` (S74), `.sec`
  (S20), `.eyebrow` (`--hero`, `--dark`) з `.dot`, двоярусні заголовки `.tt` + `.tt-l`/`.tt-b` з ролями
  `.h1-inner`, `.h2-sec`, `.lead` (S78), `.para` (S61), кнопки `.btn-hero` + `.arw`, `.btn-dark60`,
  `.btn-plain`, `.btn-p52`, `.btn-tile`, `.link-arw`.
- Телефони: екран `templates/v2/phones/Ph<Name>.html` = вміст масштабованого контейнера борда
  (статус-бар можна вставити `{{> ph-status}}`); на сторінці `{{phone PhTalk}}` дає один телефон
  у рамці (P16); тексти інтерфейсу телефонів (не німецькі приклади) лише з
  `content/site/<мова>/phones.json` як `{{phones.<Екран>.sNN}}`, повторювані між екранами як
  `{{phones.shared.sNN}}`, мова перекладу всередині німецького блоку `lang="{{$.htmlLang}}"`;
  `{{phone-pair PhFix PhTalk}}` пару героя (P15: задній, передній; на мобільному
  лишається передній). Якщо екран показує нижню частину, перший рядок файла
  `<!-- ph-offset: -289.2px -->`.
- `collection`: маніфест з `"route": "/guides/{slug}/", "collection": "guides"` збирається для кожного
  `content/site/<мова>/guides/<slug>.json` (цей JSON і є `{{page}}`).

`/contact/` і `/contact/de/` стають статичними редиректами на `/help/#contact` (форма Help повинна мати
`id="contact"`), щойно існує українська сторінка з маршрутом `/help/`; доти працюють старі сторінки.
Сторінка-полігон спільних частин: `V2_DEV=1 npm run build`, потім `/_kit/`.

## Одноразове налаштування GitHub Pages

1. Створити репозиторій і запушити: `gh repo create 0G3RA/eduvia-web --private --source . --push`
   (Pages на приватному репо потребує платного плану; інакше `--public`).
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Custom domain: `geteduvia.com` (+ Enforce HTTPS після видачі сертифіката).
4. DNS у реєстратора: `A`-записи apex-домену на IP GitHub Pages
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153),
   опційно `CNAME www -> 0g3ra.github.io`.

Поки DNS не переключений, сайт доступний на `https://0g3ra.github.io/eduvia-web/`
(у цьому режимі абсолютні шляхи `/privacy/` працюватимуть тільки з кастомним доменом,
тому домен варто підключити одразу).

**Гайди тимчасово прибрані (23.12.2026):** `guides`, `guide`, `situation`, `compare` мають `"dev": true`
(будуються лише з `V2_DEV=1`), посилання вилучені з шапки, футера, мобільного меню і 404. Тексти лишились у
`content/site/`. Повернути: відкотити коміт «Site: guides and compare hidden for now».
