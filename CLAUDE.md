# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this workspace.

## Repository Overview

This repository contains the **Kinetic Brand Partners marketing website**.

**Repository**: `https://github.com/tigerswim/kineticbrandpartners.git`
**Local path**: `/Volumes/Mac Mini 2TB SSD/Dan/Kinetic Brand Partners/Projects/marketing-site`

**Related Standalone Repositories** (separate repos, not in this directory):
- **job-tracker** - `https://github.com/tigerswim/job-tracker.git`
- **RacePrep** - `https://github.com/tigerswim/raceprep.git`
- **sagenet-website** - `https://github.com/tigerswim/sagenet-website.git`

## Repository Structure

All project files live at the **repository root** (no subdirectory nesting):

```
kineticbrandpartners/ (repo root)
├── src/               # Next.js source code
│   ├── app/           # Pages and routes
│   ├── components/    # Shared components
│   └── styles/        # Global styles
├── public/            # Static assets (images, videos, logos)
├── package.json       # Dependencies
├── next.config.js     # Next.js config
├── tsconfig.json      # TypeScript config
├── netlify.toml       # Netlify deploy config
├── FFP/               # Separate project (excluded from TS build)
├── impeccable/        # Separate project (excluded from TS build)
└── CLAUDE.md          # This file
```

> **Note**: `FFP/` and `impeccable/` are separate projects nested here for convenience. They are excluded from the TypeScript build via `tsconfig.json`. Do not modify files in those directories as part of marketing-site work.

## Project Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run lint     # Run linter
npx tsc --noEmit # Check TypeScript errors
```

## Git Workflow

```bash
git status
git add src/ public/ <other-files>
git commit -m "Description"
git push origin main
```

**Do not stage**: `.playwright-mcp/`, `lt-*.png` screenshot files, `public/Videos/originals-backup/`, `.mov`/`.mpg` files — all covered by `.gitignore`.

## Deployment

- **Platform**: Netlify
- **Base Directory**: *(repo root — leave blank in Netlify dashboard)*
- **Build Command**: `npm run build`
- **Publish Directory**: `out`
- **Node Version**: 20 (Active LTS)
- **Trigger**: Push to `main` branch automatically deploys to `kineticbrandpartners.com`

## Important Paths

- **Source**: `src/`
- **Pages**: `src/app/`
- **Components**: `src/components/`
- **Styles**: `src/styles/`
- **Public assets**: `public/`
- **Candidate pages**: `src/app/locumtenens/`, `src/app/ups/`, `src/app/calendly/`

## Environment Variables

Uses `.env.local` if needed (never commit this file):
```
.env.local
```

## Tech Stack

- **Framework**: Next.js 15 (static export)
- **Language**: TypeScript
- **Fonts**: Besley 600 (display) + Lato (text, matches the logo wordmark), loaded via `next/font/google`
- **Styling**: Plain CSS — `src/app/globals.css` (legacy candidate-page styles) + `src/app/site.css` (main site, scoped under `.site`)
- **Deployment**: Netlify

## Design System

Three parallel design surfaces live in this repo:

1. **Main site** — `/`, `/about`, `/work` (redesigned December 2026). Light ground, wordmark navy, and the logo teal used as full color blocks. Each page imports `@/app/site.css` and puts `site` on its root `<div>`; **every rule except a small reset is scoped under `.site`**. Components live in `src/components/site/`: `Nav`, `Contact` (closing block plus footer), `HeroLoop` (silent ad loop with a pause control, off under `prefers-reduced-motion`), `VideoFrame`. No scroll reveals or count-ups: stats are plain text in the HTML so crawlers and link previews read the real numbers. The older `kbp-main.css` is unused.

2. **Candidate pages** — `/sbd`, `/gc`, `/ups`, `/ws`, `/keh`, `/locumtenens`, `/finsync`, `/calendly`, `/landmark`. These are unlinked from site navigation and `Disallow`ed in `robots.txt`; they stay live so they can be shared directly as examples. These keep the **legacy Kinetic Flow** styles in `globals.css` plus per-page brand overrides in `src/app/<page>/page.css`. Each imports `globals.css`, its own `page.css`, then `critical.css`, in that order; `layout.tsx` loads no CSS. They do **not** import `site.css`. Each surface is isolated by both import and CSS scope — don't edit one surface's stylesheet for another's changes.

   **Every new candidate page requires:**
   - **Hamburger menu** — create a `<Company>MobileMenu` client component (pattern: `src/components/CalendlyMobileMenu.tsx`). The desktop nav hides at `max-width: 768px`; the hamburger shows. Place `<CompanyMobileMenu />` in the header alongside the desktop `<ul>`. Mobile menu must be a **dropdown** (not full-screen): `position: fixed; top: [nav-height]; left: 0; right: 0` — never use `inset` bottom: 0. Nav header z-index must exceed the dropdown z-index so the X button stays tappable. Dropdown and its `li a` elements must explicitly set `font-family` to the company font — the portal renders outside `.company-page` scope and won't inherit CSS custom properties.
   - **Thanks Mom video height matching** — the two Thanks Mom videos (Cullen: 352×240, Debbie: 320×240) have different aspect ratios. Set `style={{ aspectRatio: "352/240" }}` on **both** `.media-wrapper` divs, and `style={{ height: "100%", objectFit: "contain" }}` on both `<video>` elements. This makes them render at the same height with minimal letterboxing.

**Main-site color tokens** (in `site.css`, under `.site`): `--navy` for text and buttons, `--teal` for color blocks (navy text on top), `--teal-deep` for underlines and focus rings, `--ground` for the page.

## Best Practices

1. Run `npm run build` locally before pushing — Netlify will fail if the build breaks
2. Keep large video files out of git (use `.gitignore`; originals stay local only)
3. `FFP/` and `impeccable/` are excluded from builds — don't edit them for marketing-site work
4. Candidate pages each have their own `page.css` for brand-specific overrides — make changes there, not in `site.css` or `globals.css`
5. When adding a new main-site page, import `@/app/site.css` and put `site` on the root `<div>`

---

**Last Updated**: December 2026
