# Minimalist Personal Portfolio Format — Structure, Style & Prompt Guide

This document describes the complete structure, visual design system, interactive behavior, and a reusable prompt template to build or recreate this minimalist single-column developer/engineer portfolio website (zero build tools, pure HTML/CSS/JS).

---

## 1. File Architecture

```text
portfolio/
├── index.html          # Main single-column portfolio page
├── blog.html           # Minimalist standalone blog page
├── styles.css          # Design tokens (light/dark), layout, animations, responsive rules
├── script.js           # Scroll progress bar, blur-fade reveal, accordions, lightbox, theme toggle
└── assets/
    ├── profile.jpeg    # Circular hero avatar + full-size lightbox photo
    └── resume.pdf      # Direct PDF opened from the floating dock
```

---

## 2. Design System & Visual Style

### Layout & Grid
- **Column Width**: Centered narrow editorial container (`max-width: 720px`, `padding: 4.5rem 1.5rem 7.5rem`, `gap: 3.5rem` between sections).
- **Navigation**: No top navbar. Uses a fixed frosted-glass **floating bottom dock** (`bottom: 1.25rem`, centered horizontal pill on desktop, `backdrop-filter: blur(14px)`). On mobile (`<= 640px`), it automatically collapses into a bottom-right circular toggle button (`46px × 46px`) that opens vertically upward into a sleek vertical pill on a single tap (closing on outside tap or `Esc`).
- **Top Scroll Progress Bar**: Fixed `3px` line across the very top of the viewport using a smooth gradient (`#6366f1 → #a855f7 → #ec4899 → #f97316`), GPU-accelerated via `transform: scaleX(progress)` from `transform-origin: left`.

### Color Tokens (Light & Dark Mode)
| Token | Light Mode (`:root`) | Dark Mode (`[data-theme="dark"]`) | Usage |
|---|---|---|---|
| `--bg` | `#ffffff` | `#09090b` | Page background |
| `--surface` | `#ffffff` | `#111113` | Card backgrounds |
| `--surface-subtle` | `#fafafa` | `#18181b` | Subtle hover / avatar bg |
| `--text` | `#0a0a0a` | `#fafafa` | Primary headings & titles |
| `--text-soft` | `#52525b` | `#d4d4d8` | Subtitles, bold labels, icons |
| `--text-muted` | `#71717a` | `#a1a1aa` | Body copy, dates, descriptions |
| `--border` | `#e4e4e7` | `#27272a` | Hairline card & timeline borders |
| `--pill-bg` | `#f4f4f5` | `#27272a` | Skill & project tech tags |
| `--badge-bg` / `--badge-text` | `#0a0a0a` / `#ffffff` | `#fafafa` / `#09090b` | High-contrast section pill badges |
| `--accent-link` | `#2563eb` | `#60a5fa` | Contact link, active dock icon, hover accents |

### Typography Scale
- **Primary Font**: `Inter` (weights 400–800) with tight display tracking (`-0.035em` to `-0.04em`).
- **Monospace Accent**: `JetBrains Mono` (used for the subtle `"Technologies I work with"` subtitle).
- **Scale**:
  - Hero H1: `3.2rem` (`51px`), weight `800`, line-height `1.06`
  - Hero Subtitle: `1.075rem` (`17.2px`)
  - Big Centered Headings: `2.5rem` (`40px`), weight `800`
  - Section Headings: `1.35rem` (`21.6px`), weight `700`
  - About Body & Row Titles: `0.975rem` (`15.6px`)
  - Experience Bullets & Certification Text: `0.9rem` (`14.4px`)
  - Project Titles: `1.025rem` (`16.4px`)
  - Project Bullets: `0.875rem` (`14px`)
  - Tags & Badges: `0.74rem – 0.8rem` (`11.8px – 12.8px`)

### Copywriting Tone
- **Hero**: Short greeting (`Hi, I'm [First Name]`) + 1 concise sentence summarizing role and focus.
- **About**: Lowercase, conversational, authentic short paragraphs (no corporate fluff, no unnecessary hyphens or em dashes).
- **Projects**: Every project uses **2 scannable bullets**:
  - **Impact:** Plain English business outcome for HR and non-technical readers.
  - **Tech:** Concrete architecture, models, guardrails, and stack for engineers.

---

## 3. Page Sections (Top to Bottom)

### `index.html`
1. **Top Scroll Progress Bar**: Gradient progress indicator synced to scroll position.
2. **Hero**: Two-column flex header — bold name + subtitle on the left, `110px` circular clickable profile avatar on the right (opens a frosted-backdrop full-size lightbox modal with `Esc` and click-outside dismissal).
3. **About**: Left-aligned `About` heading with punchy, human short paragraphs.
4. **Work Experience**: Compact horizontal rows with circular monogram avatars, company/role title + invisible borderless down-arrow button (rotates `180deg` when open, no border/outline/hover box), right-aligned date range, and smoothly expandable bullet lists. All rows start **closed by default**; clicking anywhere on an experience container toggles it open/closed while ignoring text drag-selections (`window.getSelection()`) so visitors can freely highlight and copy text without accidentally collapsing the card.
5. **Education**: Matching row card with circular monogram, institution, degree, and date range.
6. **Skills**: Centered heading + monospace subtitle + **dual-row infinite monochrome SVG icon marquee** (opposite directions, soft horizontal edge fade masks, pauses on hover) + centered compact pill cloud for additional core competencies.
7. **My Projects**: Centered high-contrast pill badge (`My Projects`), large bold heading (`Check out my latest work`), short subtitle, and a **2-column card grid** (with a `.project-card-wide` full-width span for an odd 3rd project so the grid stays balanced). Each card contains title, `Impact` + `Tech` bullets, tech stack pills, and icon action buttons (`Live`, `GitHub` / `Source`).
8. **Certification**: Centered pill badge (`Certification`) directly above a clean left-bordered vertical timeline with circular monogram badge, issuer, credential title, concise description, and `Verify Badge ↗` button.
9. **Contact**: Centered pill badge (`Contact`), `Get in Touch` heading, and concise centered copy with a single clickable blue email link.
10. **Floating Bottom Dock**: Fixed frosted-glass pill with tooltips and subtle hover magnification:
    - Internal links: `Home` (`index.html`, active highlight), `Blog` (`blog.html`)
    - Divider
    - External links: `GitHub`, `LinkedIn`, `X`, `Medium`, `Email`, `Resume` (direct PDF)
    - Divider
    - `Theme Toggle` (Sun/Moon SVG swap, persisted via `localStorage` and applied pre-paint in `<head>` to prevent flash of wrong theme).

### `blog.html`
- Shares the exact same `styles.css`, `script.js`, top scroll progress bar, and floating bottom dock (with `Blog` marked active).
- Minimalist top-aligned layout (`max-width: 720px`) with a lowercase `blog` heading and clean stacked entries (title + `YYYY-MM-DD` date underneath; clicking the entry header expands the post while ignoring text selection so post copy stays selectable).

---

## 4. Reusable Style & Build Prompt

Use the prompt below whenever you want to generate or rebuild a portfolio in this exact format from a resume and photo:

```markdown
Build a clean, minimalist personal portfolio website using pure HTML, CSS, and vanilla JavaScript (no frameworks or build tools) based on my attached resume and profile photo.

### File Structure
Create:
- `index.html` (main portfolio)
- `blog.html` (separate minimalist blog page)
- `styles.css` (shared styles, CSS custom properties for light & dark mode, responsive rules)
- `script.js` (scroll progress bar, blur-fade scroll animations, expandable rows, photo lightbox modal, persisted theme toggle)
- Place my profile photo and resume PDF in `assets/`.

### Visual Design & Layout
- Single-column centered editorial layout (`max-width: 720px`, generous whitespace, no top navigation bar).
- Typography: Load `Inter` (400–800) and `JetBrains Mono` (400–500) from Google Fonts. Use tight negative letter-spacing on bold display headings and comfortable readable body sizes (`0.9rem–0.975rem` body/bullets, `0.875rem` project bullets, `1.025rem` project titles).
- Theme: Pure white light mode (`#ffffff`, `#0a0a0a` text, `#71717a` muted, `#e4e4e7` hairline borders) and crisp dark mode (`#09090b`, `#fafafa` text, `#a1a1aa` muted, `#27272a` borders), persisted in `localStorage` with an inline pre-paint script in `<head>` to avoid theme flash.
- Top Scroll Progress Bar: Add a fixed `3px` gradient line (`#6366f1 -> #a855f7 -> #ec4899 -> #f97316`) at the top of the viewport that scales smoothly left-to-right on scroll down and retracts on scroll up.
- Entrance Animations: Subtle blur-fade reveal (`opacity`, `translateY`, `blur`) triggered via `IntersectionObserver`.
- Clean Copy: Avoid unnecessary hyphens and em dashes in prose.

### Sections on `index.html`
1. **Hero**: Two-column row with bold `Hi, I'm [First Name]` heading + 1-line role summary on the left, and a `110px` circular profile avatar on the right. Clicking the avatar opens a blurred-backdrop lightbox modal showing the full photo (closable via close button, clicking outside, or `Esc`).
2. **About**: Left-aligned `About` heading followed by short, lowercase, personal paragraphs in an authentic, non-corporate voice covering how I got into engineering, how I work, my hobbies outside coding ([INSERT HOBBIES]), and what roles I'm open to.
3. **Work Experience**: Compact rows with circular monogram avatars, bold company/title, an invisible borderless down-arrow button (no border, outline, shadow, or hover box; rotates `180deg` when open), right-aligned date ranges, and expandable bullet details. All experience rows must start **closed by default**. Clicking anywhere on an experience container should expand/collapse it, while ignoring drag-selected text (`window.getSelection()`) so visitors can freely select and copy text without closing the card. Populate strictly from my resume.
4. **Education**: Same clean row card style with circular monogram, institution, degree, and years.
5. **Skills**: Centered `Skills` heading, monospace `"Technologies I work with"` subtitle, two opposite-direction infinite monochrome SVG icon marquees with soft horizontal edge fade masks (pausing on hover), plus a centered compact pill list of remaining skills from my resume.
6. **My Projects**: Centered high-contrast black/white pill badge (`My Projects`), bold centered heading (`Check out my latest work`), brief lead sentence, and a 2-column card grid (if there are 3 projects, span the 3rd card across 2 columns on desktop so the grid is balanced). Each project card MUST summarize the project in **2 bullets**:
   - **Impact:** Plain English business value for HR and non-technical readers.
   - **Tech:** Concrete architecture, models, and engineering stack for technical readers.
   Include compact tech stack pills and icon buttons (`Live`, `GitHub` / `Source`) at the bottom of each card.
7. **Certification**: Centered `Certification` pill badge directly above a left-bordered vertical timeline with circular monogram badge, issuer, title, short description, and `Verify Badge ↗` button (no extra big heading or filler subtitle).
8. **Contact**: Centered `Contact` pill badge, `Get in Touch` heading, and concise copy with a single clickable blue `mailto:` link to my email (no phone number or extra links).
9. **Floating Bottom Dock**: Fixed centered frosted-glass horizontal pill on desktop (`> 640px`) with hover lift and tooltips; on mobile (`<= 640px`), collapses into a bottom-right circular FAB (`46px × 46px`) that opens vertically upward into a vertical pill on a single tap (with horizontal dividers, left-side tooltips, and click-outside / `Esc` dismissal):
   - `Home` (`index.html`) and `Blog` (`blog.html`) — highlight the active page icon in blue
   - Divider
   - `GitHub`, `LinkedIn`, `X`, `Medium`, `Email`, `Resume` (linking directly to `assets/[resume].pdf`)
   - Divider
   - Light/Dark Theme Toggle (Sun/Moon icons)

### Separate `blog.html`
- Minimalist standalone page sharing the same top scroll progress bar, styles, and floating bottom dock (with `Blog` highlighted active).
- Left-aligned lowercase `blog` heading and clean vertical list of posts showing title + `YYYY-MM-DD` date, starting with a `Hello World` post whose header toggles the body cleanly on click (ignoring text selection so content stays copyable).

### My Details to Fill In
- **Name**: [Full Name / First Name]
- **Role / Tagline**: [One-line engineering positioning]
- **Hobbies (for About)**: [Personal interests outside coding]
- **Links**: GitHub `[URL]`, LinkedIn `[URL]`, X `[URL]`, Medium `[URL]`, Email `[Email]`
- **Resume & Photo**: Attached / located at `assets/`
```
