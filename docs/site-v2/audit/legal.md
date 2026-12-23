# Аудит: legal-сторінки сайту v2

Дата: 14.12.2026. Виконавець: агент legal. Контракт: `docs/site-v2/SPEC.md` 3.17–3.20, P24–P26, G-13, G-18.

## Що зроблено

- `build/legal-v2.mjs`: збирає Privacy, Terms (EN+DE), Delete account (EN+DE), Impressum, Third-Party Notices як
  звичайні v2-білди (шаблон `templates/v2/pages/legal.html`, словник `page.*`), тож вони отримують v2-head,
  шапку, футер, мобільне меню і cookie-банер. Текст і структура з `content/*.md` (тими самими `marked`,
  `takeMetaLine`, `splitH2`, `wrapTables`, що й стара оболонка); борди дають лише оболонку і типографіку.
- `assets/v2/pages/legal.css`: стилі під `.pg-legal`, десктоп і `@media (max-width:767px)` за M_-бордами.
- `build.mjs`: один імпорт і блок у `planV2` між коментарями `--- site v2 legal hook`. Старий `buildLegal`
  не змінено; v2-сторінки перезаписують його файли на тих самих маршрутах. `/contact/` сюди не входить.
- Маршрути без змін: `/privacy/`, `/privacy/de/`, `/terms/`, `/terms/de/`, `/delete-account/`,
  `/delete-account/de/`, `/impressum/`, `/third-party-notices/`. Якорі `#summary`, `#section-N` збережено.
- Meta Pixel: `data-no-pixel` на всіх legal-сторінках (раніше лише на Delete).

## Текст: стара сторінка проти нової

Скрипт порівнює послідовність слів документа (старий `.lhero-in` + `main.lbody` проти нового `.lg-hero` +
`main`, без змісту, перемикача мови і `<script>`). Форма і скрипт порівнювались як HTML дослівно.

| Сторінка | Слів (стара / нова) | Форма і скрипт | Різниця |
|---|---|---|---|
| /privacy/ | 7172 / 7155 | так само | лише оболонка: «Legal / Privacy Policy» (хлібні крихти), підзаголовок «How Eduvia handles…», «35 min read», «1 min read»; мета-рядок тепер з «·», як у md |
| /privacy/de/ | 6644 / 6627 | так само | те саме німецькою |
| /terms/ | 3519 / 3512 | так само | крихти, «17 min read», «·» у мета-рядку |
| /terms/de/ | 3303 / 3298 | так само | те саме німецькою |
| /delete-account/ | 598 / 579 | ідентичні | крихти, підзаголовок «Two ways: …», «·» у мета-рядку |
| /delete-account/de/ | 577 / 558 | ідентичні | те саме німецькою |
| /impressum/ | 137 / 139 | так само | крихти; «Nur auf Deutsch verfügbar» (рядок борда в герої); блок «Dieses Impressum gilt auch … Threads» стоїть на своєму місці з md (стара сторінка переносила його в кінець) |
| /third-party-notices/ | 288 / 282 | так само | крихти, «1 min read» |

Жодне слово документа не зникло і не додалось: прибрані лише рядки старої оболонки (вони жили в `build.mjs`,
не в md). Підзаголовки і «N min read» на бордах відсутні.

## Функціональні перевірки (headless Chrome, fetch підмінено, на API нічого не надсилалось)

| Перевірка | Результат |
|---|---|
| Поля форми | `email`, `note`, кнопка: як було |
| Порожній email | фокус на полі, запиту немає |
| Надсилання | `POST https://api.geteduvia.com/public/account-deletion`, `content-type: application/json`, `{"email":"a@b.de","note":"n1"}` (email обрізано trim, як було) |
| Стан після | кнопка `disabled`, `#deletion-result` (`role="status"`) показує текст з md; DE-варіант показує німецький текст і при помилці мережі |
| Pixel | `data-no-pixel` на `<body>`, `fbq` відсутній |
| EN/DE перемикач | `/privacy/` ↔ `/privacy/de/` з `aria-current`, так само Terms і Delete; Impressum і Notices без перемикача (G-18) |
| Футер | посилання «Правове» ведуть на версії мови документа (DE-сторінки на DE-документи) |
| head | title `<H1> · Eduvia`, canonical = маршрут, `og:locale` en_US / de_DE, sitemap містить усі 8 |

## Оболонка і типографіка проти бордів (1440 і 390)

Знімки «борд | сайт» у `docs/site-v2/audit/legal/` (`<page>-1440.jpg`, `<page>-390.jpg`; DE-версії без борда:
`privacy-de-*.jpg`, `delete-de-*.jpg`). Значення звірено через `getComputedStyle`.

| Елемент | Статус | Примітка |
|---|---|---|
| Герой P26: градієнт (sky/lilac/peach/mint/green), padding 88/40/72 → 48/20/44, gap 24 | OK | |
| Eyebrow «Legal»/«Rechtliches» 12px/800 1.2px `#3B3846` + крапка | OK | |
| H1 64px/800 −2.6px 1.04 → 34px −1.4px | OK | |
| Мета 15.5px/600 `#3B3846` mt 18 | OK | текст з md («Effective Date: 2026-10-16 · Version 1.4»), не з борда |
| Перемикач EN/DE (P8) | OK | посилання, не span |
| Тіло padding 56/40 → 56/20; спейсер 80; без CTA | OK | |
| Зміст P24: 300px, 22/24, r28, card; пункти 14.5/1.35, номер 22px `#8A8597` | OK | містить і «· The short version» (як стара сторінка) |
| Мобільний зміст на всю ширину над текстом, gap 28 | OK | |
| Плашка «Макет показує…» | не виводиться | G-6 |
| Вступ документа (до першого `##`) | DIFF (навмисно) | на борді його немає; md перемагає (G-13) |
| «The short version»: mt 20, p 32, r32; H2 28px −0.8 → p 24, r28, 22px | OK | |
| Розділ P25: 30px 0, межа `#ECE8F4`, H2 26px/800 −0.7 1.2 → 21px, номер `#8A8597` mr 10 | OK | |
| Тіло розділів (абзаци, h3, списки, таблиці) | DIFF (немає борда) | на бордах сірі смуги; взято ролі legal-тексту бордів: 16.5px/1.55 `#2B2833`, маркер S71; таблиці в картці r24 з прокруткою |
| Terms §8: цінові картки Pro Monthly / Pro Yearly | DIFF (навмисно) | на борді вигадані картки, у md це список; md перемагає |
| Delete: картки p 32 r32 → p 24 r28, H2 26 → 21 | OK | |
| Delete: порядок карток | DIFF (навмисно) | порядок md (7 розділів, з «Send a deletion request» і «Related»), дві колонки CSS columns зберігають порядок читання |
| Delete: кроки з чорними кружками 32px S72 | OK | |
| Delete: «What is not, and why» рядками з межею `#F0ECF5` | OK | тексти з md (довші за борд) |
| Delete: поля h56 r16 рамка `#E7E2F0`, label 14px/700, кнопка B-dark-56 з кружком 42 | OK | розмітка з md без змін, стилі через CSS (`!important` перекриває інлайн-стилі md); note це textarea 120px (P12), на борді input |
| Delete: рядок результату | DIFF (немає борда) | плашка S63; P12-стани «Надіслано/Не вдалося» не використано, бо стани задає скрипт з md |
| Impressum: колонка 820, розділи 28px 0 з межею, H2 24px/800 −0.6, текст 16.5/1.55 | OK | |
| Impressum: розділи | DIFF (навмисно) | з md: «Angaben gemäß § 5 DDG», «Anbieter», «Kontakt», «Verantwortlich…», «Umsatzsteuer», «Verbraucherstreitbeilegung»; посилання «Kontaktformular» з борда не додано, у md це рядок з URL |
| Notices: грід 2 колонки gap 28/20, заголовок групи 17px/700, картка p 4/24 r28, рядок ≥56, чип 12.5px/800 r8 | OK | |
| Notices: групи і рядки | DIFF (навмисно) | групи з md (є «Notes», немає «Website», більше iOS-пакетів); під назвою рядок Source (є в md, на борді немає) |
| Шапка, футер, cookie-банер | OK | спільні партіали foundation |

## Питання до власника

1. Мова оболонки: шапка, футер і cookie-банер на EN/DE-документах українські (так на бордах і так дає
   `common.json`), `<html lang="uk">`, а документ має `lang="en"`/`"de"`. Лишити так до перекладу, чи
   EN/DE-оболонка? (G-1 щодо legal відкрите.)
2. Meta Pixel тепер не вантажиться на жодній legal-сторінці (раніше на Privacy/Terms міг після згоди). Так
   і задумано?
3. «Nur auf Deutsch verfügbar» у герої Impressum узято з борда (не з md). Лишити?
4. Документи посилаються на контактну сторінку, яка тепер редиректить на Help (українська форма):
   `privacy.en.md` 3.10 і Changelog 1.2 (`/contact`), `privacy.de.md` 3.10 і Änderungsprotokoll 1.2
   (`/contact/de/`), `impressum.md` «Kontaktformular» (`/contact/de/`). Текст md не змінено; чи оновлювати
   документи (і чи прийнятна українська форма як «Kontaktformular» в Impressum за § 5 DDG), вирішує власник.
