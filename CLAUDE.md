# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server**: `npm run dev` (uses Turbopack)
- **Build**: `npm run build` (static export to `out/`)
- **Lint**: `npm run lint`
- **No test suite exists** — there are no test scripts or test files.

## Architecture

PRISM is a **configuration-driven** personal/academic website generator built on Next.js 15 (App Router) with static export (`output: 'export'`). All content is authored in TOML, Markdown, and BibTeX files — no code changes needed for content updates.

### Content → Code flow

All user content lives in `content/` (default locale) and `content_<locale>/` (translations). At build time:

1. `src/lib/config.ts` reads `content/config.toml` via `smol-toml` to produce the global `SiteConfig` (site metadata, author info, social links, navigation menu, i18n settings, feature flags).
2. `src/lib/content.ts` provides `getMarkdownContent()`, `getBibtexContent()`, and `getTomlContent()` — each resolves locale-aware file paths (localized → default fallback) and reads files from disk at build time (Node.js `fs`).
3. `src/lib/bibtexParser.ts` parses `.bib` files using `bibtex-parse-js` into `Publication` objects. Custom BibTeX fields (`selected`, `preview`, `description`, `code`) control display behavior. Author highlighting is derived from `config.toml`'s `author.name`.
4. `src/lib/bibtexInline.ts` handles BibTeX inline formatting commands (`\textit{}`, `\textbf{}`, etc.), producing both plain text and a `BibTeXInlineNode` tree for rich rendering.

### Routing

- **Homepage** (`/`): `src/app/page.tsx` loads data for all locales server-side, passes `dataByLocale` to `HomePageClient`. Supports two modes controlled by `features.enable_one_page_mode`: single about-page vs. all pages rendered inline.
- **Dynamic pages** (`/[slug]`): `src/app/[slug]/page.tsx` uses `generateStaticParams()` to create routes from `config.toml`'s `navigation` entries. Each slug maps to a TOML file in `content/` with a `type` field:
  - `publication` → BibTeX-powered publications list with search/filter
  - `text` → Markdown content (e.g., CV, Bio)
  - `card` → Card grid (e.g., Awards, Projects)

### Server/Client split

Pages use a **server component → client component** pattern:
- **Server** (`page.tsx`): reads all locale data from disk, builds `dataByLocale: Record<string, T>` map
- **Client** (`*Client.tsx`): `'use client'`, reads `locale` from Zustand store, selects the matching data or falls back to default locale

Key client components: `HomePageClient`, `DynamicPageClient`, `PublicationsList`, `TextPage`, `CardPage`.

### State management

- **Theme**: Zustand store with `persist` middleware → `localStorage` key `theme-storage`. Dark mode uses the Tailwind `class` strategy.
- **Locale**: Zustand store → `localStorage` key `locale-storage`. Bootstrapped via an inline `<script>` in `layout.tsx` to avoid flash. Resolution order: `data-locale` attribute → persisted preference → browser language → default.

### i18n

Configured in `content/config.toml` under `[i18n]`. Modes: `auto` (browser language detection) or `fixed`. Runtime config is computed by `src/lib/i18n/config.ts` → `getRuntimeI18nConfig()`. Locale resolution in `src/lib/i18n/messages.ts` provides UI string translations.

### Styling

- Tailwind CSS v4 with `@import "tailwindcss"` and CSS custom properties for theming (`globals.css`)
- Dark mode defined via `.dark` class with `@variant dark` directive
- Chinese locale gets a serif CJK font override via `html:lang(zh)` / `html[data-locale^="zh"]`
- Utility classes: `glass` / `glass-card` for glassmorphism, `card-bg` for dark-mode-aware card backgrounds

### Path alias

`@/*` maps to `./src/*` (configured in `tsconfig.json`).
