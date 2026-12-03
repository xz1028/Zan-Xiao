# ZX homepage implementation plan

> **For agentic workers:** Use executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Deliver the approved bilingual AI × electrical homepage while preserving the original giant ZX.

**Architecture:** Locale-prefixed server-rendered public pages share a typed dictionary, localized content and a small client preference provider. Reuse the existing ZX geometry, next-themes and CSS drawing treatment. Existing unconfigured pages stay out of discovery and return a localized empty/error state.

**Tech Stack:** Next.js 16.3.5, React 19, TypeScript, Tailwind v4, Motion, Vitest; existing lockfile.

**Spec:** ../specs/2026-12-03-zx-ai-ee-design.md

## Global constraints

- No new dependency versions; main is explicitly authorized by the user.
- Preserve the original geometry and giant ZX size; footer must also draw ZX.
- No video, portrait or portfolio implementation. Only the existing public page paths gain locale equivalents.
- Real source facts, supplied PDF unchanged; retain mandatory licenses.
- One topic per verified commit; never rewrite baseline/history.

## B1: Locale routing, dictionaries and existing public pages

Files: src/i18n/{config,dictionaries,provider,preferences,content,posts}.ts(x), src/proxy.ts, src/app/[locale]/\*\*, root layout, sitemap and shared localized shell.

Interfaces: `Locale = 'zh' | 'en'`; `selectLocale(saved, acceptLanguage): Locale`; `localeHref(path, locale): string`; `getDictionary(locale)`; `getContent(locale)`; `getPosts(locale)`.

- [ ] Test locale choice, weighted browser language, invalid storage, prefix replacement and preservation of query/hash; confirm red.
- [ ] Implement pure helpers; render existing home/research/career/contact/blog routes with server dictionaries. Example: `selectLocale('zh', 'en') === 'zh'`; `localeHref('/en/blog?q=1#note','zh') === '/zh/blog?q=1#note'`.
- [ ] Persist chosen locale to zx.locale and zx_locale; root HTML lang and metadata use locale from proxy. Keep server text readable without JS. Translate all five existing posts.
- [ ] Run tests and production build; inspect English/Chinese HTML, redirect/header/cookie behavior. Commit `feat: add Chinese and English interface`.

## B2: Explicit theme choice

Files: src/components/theme-toggle.tsx, localized shell/provider and tests.

- [ ] Reproduce binary mode inability to keep an explicit choice equal to system color.
- [ ] Render native three-option select from dictionary; call `setTheme(value)` unchanged. Synchronize theme-color from resolvedTheme. Verify persisted modes and live system change in browser.
- [ ] Commit `feat: add explicit light dark and system themes`.

## B3: Content and publication state

Files: src/i18n/content.ts, publication grouping helper/test, original project and career data.

- [ ] Test all paper states and counts, correcting Safety Guard/robot ownership.
- [ ] Add stable publication status, group only nonempty published/submitted/in-preparation arrays. Align eight projects with supplied CV, keep individual contribution limits.
- [ ] Verify data against CV and render both languages. Commit `feat: align content with AI and electrical research`.

## B4–B5: ZX and public branding

Files: localized hero/footer, original mark component, public icons, site configuration, package metadata, README/NOTICE.

- [ ] Capture baseline mark bounds; compare identical viewports and confirm full-width mobile presence.
- [ ] Retain original GLYPH_PATH/extrusion; remove public template author, demonstrations and unverified badges/statistics. Use actual ZX geometry in footer/icons.
- [ ] Verify geometry, both themes and public HTML; preserve LICENSE. Commit B4 `feat: retain the large ZX visual identity`, B5 `refactor: replace template branding with ZX`.

## B6: Contacts and CV

Files: contact configuration, download components/menus/markdown routes, public/ZX-CV.pdf.

- [ ] Assert download points to existing PDF and supplied hash, mailto/tel/GitHub are direct, all external HTML links include both rel values.
- [ ] Copy supplied PDF unchanged, replace all live DOCX references, remove public/cv.docx. Download filename ZX-CV.pdf; dictionary explicitly says English PDF.
- [ ] Verify real HTTP PDF and links. Commit `feat: provide direct contact and PDF CV downloads`.

## B7–B8: Accessibility and motion

Files: localized shell/navigation/search/errors/styles, Motion provider and original ZX component.

- [ ] Exercise 320/390/640/768/1440 widths, keyboard navigation/Escape/focus return, skip link, empty/no-results/404.
- [ ] Add CSS focus-visible/scroll offsets and status output. Do not expose unconfigured pages.
- [ ] Verify reduced motion cancels transforms/automatic effects and content is readable with JS disabled; remote requests cannot block primary content.
- [ ] Commit B7 `fix: improve mobile navigation focus and empty states`, B8 `perf: respect reduced motion and keep content readable`.

## B9: Full verification and history

Files: .github/workflows, README, docs/iteration-results.md, external task STATE.

- [ ] Run complete Vitest, lint, Prettier, Next build then tsc. Record exact results/known baseline warnings.
- [ ] Browser matrix: both languages, all modes and system changes, persistence and storage failure, reduced motion, keyboard/mobile, PDF and no unexpected media.
- [ ] Record actual per-topic files/checks/commits; push authorized main and verify remote SHA. Do not claim deployment or CI execution until observed.
- [ ] Commit `ci: verify main and document staged customization`.
