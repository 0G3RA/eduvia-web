// Site v2 legal pages (docs/site-v2/SPEC.md 3.17-3.20, primitives P24-P26, gap G-13).
// STRUCTURE AND TEXT come from content/*.md verbatim; only the shell and the typography follow
// the boards (Privacy, Terms, Delete, Impressum, Notices and their M_* versions). Never copy
// legal text from a board: the boards show an outdated version of the documents.
//
// The pages go through the ordinary v2 loop of build.mjs (buildV2) as builds with the template
// templates/v2/pages/legal.html and the dictionary page.* made here, so they get the v2 head,
// header, footer, mobile menu and cookie banner like every other v2 page. The shell (common.json
// texts, html lang, fonts, header links) is the document's language (en or de) when build.mjs has
// complete v2 texts for it (shellFor), else the Ukrainian v2 shell; the document parts carry their
// own lang (en or de) either way.
//
// Kept from the old legal shell on purpose:
//   - routes and EN/DE pairs (/privacy/, /privacy/de/, /terms/, /terms/de/, /delete-account/,
//     /delete-account/de/, /impressum/, /third-party-notices/);
//   - section ids (#summary, #section-N), so links into the documents keep working;
//   - the deletion form and its script exactly as written in the md (same endpoint, fields and
//     result message); only CSS restyles them;
//   - tables wrapped in a scrollable region.
// The Meta Pixel never loads on these pages (noPixel), with or without consent.
//
// /contact/ and /contact/de/ are not built here: they stay on the old shell until Help exists,
// then build.mjs turns them into redirects (G-19b).
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const GRADIENT = { privacy: 'g-sky', terms: 'g-lilac', delete: 'g-peach', impressum: 'g-mint', notices: 'g-green' };

// Shell strings that the old UI table does not have (board texts, not legal text).
const ONLY_GERMAN = 'Nur auf Deutsch verfügbar';

export async function legalV2Builds({ pages, contentDir, marked, UI, ROUTES, baseLang, common, shellFor, helpers }) {
  const { takeMetaLine, splitH2, wrapTables, esc, stripTags } = helpers;
  const builds = [];
  for (const page of pages) {
    if (page.kind === 'contact') continue;
    const route = '/' + page.out.replace(/index\.html$/, '');
    const depth = route.split('/').length - 2;
    const up = (sitePath) => '../'.repeat(depth) + sitePath.replace(/^\//, '');
    const ui = UI[page.lang];
    const raw = await readFile(path.join(contentDir, page.src), 'utf8');
    const h1 = raw.match(/^#\s+(.+)$/m);
    const title = h1 ? h1[1].trim() : 'Eduvia';
    const { md, pills } = takeMetaLine(h1 ? raw.replace(h1[0], '') : raw);
    const metaLine = pills.join(' · ');

    let kind;
    let body;
    let meta = metaLine;
    if (page.nav === 'notices') {
      kind = 'notices';
      body = noticesBody(md, ui, { marked, splitH2, wrapTables });
    } else if (page.kind === 'doc') {
      kind = 'doc';
      body = docBody(page, md, ui, { marked, splitH2, wrapTables, esc, stripTags });
    } else if (page.kind === 'cards') {
      kind = 'cards';
      body = cardsBody(md, ui, { marked, splitH2, wrapTables });
    } else if (page.kind === 'impressum') {
      kind = 'impressum';
      body = impressumBody(md, metaLine, { marked, esc });
      meta = ONLY_GERMAN;
    } else {
      throw new Error(`legal-v2: unknown page kind ${page.kind} (${page.src})`);
    }

    const sw = page.switch
      ? `<nav class="lg-switch" aria-label="${esc(ui.langSwitch)}"><a href="${up(page.switch.en)}" hreflang="en" lang="en"${page.lang === 'en' ? ' aria-current="page"' : ''}>EN</a><a href="${up(page.switch.de)}" hreflang="de" lang="de"${page.lang === 'de' ? ' aria-current="page"' : ''}>DE</a></nav>`
      : '';

    const shell = shellFor ? shellFor(page.lang) : { lang: baseLang, common };
    builds.push({
      name: 'legal',
      manifest: {
        route,
        title: `${title} · Eduvia`,
        description: page.description,
        cta: false,
        noPixel: true,
        template: 'legal',
      },
      // Shell language (common.json, routes, fonts); og:locale and the footer's legal links
      // follow the document's language.
      lang: { ...shell.lang, og: page.lang === 'de' ? 'de_DE' : 'en_US', legal: page.lang },
      baseRoute: route,
      route,
      // The site language menu opens the same document in EN/DE (C17), not that language's home.
      langAlt: page.switch ? { en: page.switch.en, de: page.switch.de } : null,
      dict: {
        common: shell.common,
        page: {
          lang: page.lang,
          kind,
          gradient: GRADIENT[page.nav],
          eyebrow: esc(ui.legal),
          title: esc(title),
          meta: meta ? `<p class="lg-meta">${esc(meta)}</p>` : '',
          switch: sw,
          body,
        },
      },
    });
  }
  return builds;
}

// Privacy, Terms: contents (P24) + column: intro, the short version card, sections (P25).
function docBody(page, md, ui, { marked, splitH2, wrapTables, esc, stripTags }) {
  const html = wrapTables(marked.parse(md), ui);
  const { intro, sections } = splitH2(html);
  const toc = [];
  const secHtml = sections.map((s, i) => {
    const text = stripTags(s.title).trim();
    const num = text.match(/^(\d+)\.\s+(.*)$/);
    if (page.summary && i === 0 && !num) {
      toc.push({ id: 'summary', n: '·', label: text });
      return `<section class="lg-short" id="summary" aria-labelledby="summary-h"><h2 id="summary-h">${s.title}</h2><div class="lg-text">${s.body}</div></section>`;
    }
    const id = num ? `section-${num[1]}` : `section-${i + 1}`;
    toc.push({ id, n: num ? num[1] : '·', label: num ? num[2] : text });
    const isLog = /^\s*<p><strong>(Version|Versión)/.test(s.body);
    const label = num ? `<span class="lg-num">${num[1]}</span>${esc(num[2])}` : s.title;
    const body = isLog ? s.body.replace(/<p><strong>/g, '<p class="lg-ver"><strong>') : s.body;
    return `<section class="lg-sec${isLog ? ' lg-sec--log' : ''}" id="${id}"><h2>${label}</h2><div class="lg-text">${body}</div></section>`;
  });
  const tocLinks = toc.map((e) => `<a href="#${e.id}"><span>${e.n}</span>${esc(e.label)}</a>`).join('\n');
  return `<div class="lg-doc">
<nav class="lg-toc" aria-label="${esc(ui.contents)}"><div class="lg-toc-h" aria-hidden="true">${esc(ui.contents)}</div>
${tocLinks}
</nav>
<div class="lg-col">
${intro.trim() ? `<div class="lg-intro lg-text">${intro}</div>` : ''}
${secHtml.join('\n')}
</div>
</div>`;
}

// Delete account: every H2 section is a card (padding 32, r32), in the md order. The board puts
// the cards in two columns; CSS columns keep the md reading order (down the first column, then
// the second). "What is not, and why" (5th of 7) gets the board's row style.
function cardsBody(md, ui, { marked, splitH2, wrapTables }) {
  const { intro, sections } = splitH2(wrapTables(marked.parse(md), ui));
  const rowsAt = sections.length === 7 ? 4 : -1;
  const cards = sections.map((s, i) => {
    const cls = ['lg-card'];
    if (/<form[\s>]/.test(s.body)) cls.push('lg-card--form');
    if (i === rowsAt) cls.push('lg-card--rows');
    return `<section class="${cls.join(' ')}"><h2>${s.title}</h2><div class="lg-text">${s.body}</div></section>`;
  });
  return `${intro.trim() ? `<div class="lg-intro lg-text">${intro}</div>` : ''}
<div class="lg-cards">
${cards.join('\n')}
</div>`;
}

// Impressum: sections S102 in the md order. The line "Angaben gemäß § 5 DDG" heads the first
// section (as on the board); every "Label:" block becomes a section headed by its label (as on
// the old page); the md's H2 sections follow.
function impressumBody(md, metaLine, { marked, esc }) {
  const [pre, ...h2parts] = md.split(/^## /m);
  const blocks = pre.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const sections = [{ label: metaLine, md: [] }];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const lines = b.split('\n');
    const next = blocks[i + 1] || '';
    if (lines.length === 1 && b.endsWith(':') && b.length < 40 && !next.startsWith('- ')) {
      sections.push({ label: b.slice(0, -1), md: [next] });
      i++;
    } else if (lines.length > 1 && lines[0].endsWith(':') && !lines[1].startsWith('- ')) {
      sections.push({ label: lines[0].slice(0, -1), md: [lines.slice(1).join('\n')] });
    } else {
      sections[sections.length - 1].md.push(b);
    }
  }
  for (const p of h2parts) {
    const nl = p.indexOf('\n');
    sections.push({ label: p.slice(0, nl).trim(), md: [p.slice(nl + 1).trim()] });
  }
  return `<div class="lg-imp">
${sections.filter((s) => s.label).map((s) => `<section class="lg-isec"><h2>${esc(s.label)}</h2><div class="lg-text">${marked.parse(s.md.join('\n\n'))}</div></section>`).join('\n')}
</div>`;
}

// Third-party notices: intro, then one group per H2 (title 17px + card S125). A group with a
// table shows each component as a row: name, license chip, source; the table stays a table
// (header row visually hidden). A group without a table (Notes) spans both columns.
function noticesBody(md, ui, { marked, splitH2 }) {
  const { intro, sections } = splitH2(marked.parse(md));
  const groups = sections.map((s) => {
    const isTable = /<table>/.test(s.body);
    // A license that is a sentence, not an identifier, does not fit a chip: that row shows it
    // as a plain note under the source instead (text unchanged).
    const rows = s.body.replace(/<tr>(\s*<td>[\s\S]*?<\/td>\s*<td>)([\s\S]*?)(<\/td>)/g, (m, a, lic, c) =>
      lic.replace(/<[^>]+>/g, '').trim().length > 32 ? `<tr class="lg-lic-long">${a}${lic}${c}` : m);
    const inner = isTable ? rows.replace(/<table>/g, '<table class="lg-lic">') : `<div class="lg-text">${s.body}</div>`;
    return `<section class="lg-group${isTable ? '' : ' lg-group--wide'}"><h2>${s.title}</h2><div class="lg-gcard">${inner}</div></section>`;
  });
  return `${intro.trim() ? `<div class="lg-intro lg-text">${intro}</div>` : ''}
<div class="lg-groups">
${groups.join('\n')}
</div>`;
}
