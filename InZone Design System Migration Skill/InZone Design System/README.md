# InZone Design System

A design system for **InZone Business OS** — a performance-marketing operations hub for agencies running paid ads, appointment setting, and client delivery end-to-end from a single admin dashboard.

This system is the ground truth for the **v28.0+ light-mode pivot**: the product is transitioning from a dark navy-950 interface with blue/emerald accents to a **blue-primary-on-white** system. Tokens, components, and UI kits in this folder are all built around the new light surface.

---

## The Product at a Glance

**InZone Business OS** spans **129 pages** across five authenticated surfaces, all of which share this design system:

| Surface | Pages | What it does |
|---|---:|---|
| Admin Dashboard | 89 | Ads manager, appointment setter, call analytics, intelligence layer, staff + payroll, commission, territories, industries, landing page editor, creative approval, agents console |
| Client Portal | 18 | Leads, pipeline, bookings, calls, creative, jobs, billing, team, settings |
| Closer Portal | — | Deal rooms + pitch decks |
| Employee Portal | — | Ads, budgets, pay, shoots, Manus chat |
| Editor Portal | — | Video jobs |

The **core job-to-be-done**: agency operators and their clients see and control every moving part — ads, AI callers, automations, jobs, commission, performance — from one place, with per-client configuration that scales without hardcoding.

**Hannah** is the AI appointment setter, running on Vapi with **OpenClaw** — an AI operator that autonomously proposes prompt improvements, schedules calls, and monitors conversion health under admin approval. As of v28.0 (2026-04-18).

### Role-coded user types
Badges and permissions are color-coded across the product:

- `SUPER_ADMIN`
- `AGENCY_MEMBER`
- `CLIENT_OWNER` / `CLIENT_ADMIN` / `CLIENT_STAFF`
- `CLOSER`
- `EMPLOYEE`

### Dual-platform constraint — **desktop-first, then mobile**
Admin pages are **not** mobile-first-responsive. Every admin surface ships **two independent designs**:

1. **Desktop (≥1024px)** is designed **first**. It is the primary operator experience — dense tables, multi-pane layouts, sidebar + topbar chrome, keyboard affordances. This is where agency operators actually run the business.
2. **Mobile (<768px)** is designed **second, as its own artifact** — not a squeezed desktop. Mobile layouts use bottom tab bars, full-screen drawers instead of popovers, card lists instead of tables, and a stripped set of the most-used actions. Every admin screen gets a dedicated mobile counterpart.

Tablet (768–1023px) is treated as "small desktop" — the sidebar collapses to an icon rail but the desktop layout otherwise holds.

**Landing pages** (Puck editor output) are the only surface that stays **mobile-first** — because they're consumed by end-prospects on phones.

In the UI kits below, every component has a `Desktop.jsx` and a `Mobile.jsx` variant, and every screen has a `desktop.html` and `mobile.html` preview.

---

## Stack

Next.js 16 (App Router, Turbopack) · Prisma 6 · PostgreSQL on Railway · Tailwind v4 · shadcn/ui · Radix primitives · Lucide icons · **Geist** font · Framer Motion · recharts · react-big-calendar · **Puck** (landing-page block editor) · Leaflet (territory maps) · `@vapi-ai/server-sdk` · `@anthropic-ai/sdk` (Claude Sonnet for transcript analysis).

Active features this system must cover:
- Ads manager + creative approval flow
- **Hannah voice-ops console** (6 tabs: Overview / History / Assistants / Tools / Schedule / Analytics — desktop + mobile)
- Leads + pipeline + client CRM
- Staff + payroll + commission ledger
- Manus AI chat
- N8N automation config
- Landing-page **Puck** editor
- Territory maps
- Intelligence layer (ICP / hooks / competitors / seasonal / objections / fatigue / sequences strategy)

Deferred / deprecated (do **not** design for these):
- GoHighLevel integration — listed in PROJECT.md but no code exists
- WhatsApp notifications — explicitly deferred
- Dark mode — being replaced by this new light system
- ElevenLabs voice provider — `@deprecated`, Vapi is primary

---

## Sources consulted

- **`uploads/InZone 1920x279.png`** — master logo lockup. Primary brand mark: "In" in black, "Zone" in a vertical blue gradient (`#46BBD8` → `#288BC5` → `#146AB9`). Sampled into `colors_and_type.css`.
- **GitHub: `KieranRED/Inzone-Dashboard---Claude-Skills`** — a sibling repo of Claude skills for ad-image prompt building, ad copy, and mass-desire research. Provided tone and ad-copy conventions; did **not** contain the dashboard source.
- **Brief from the maintainer** — full stack, feature list, role taxonomy, and dual-platform directive.

> ⚠️ **The `KieranRED/inzone-dashboard` Next.js codebase referenced in the brief was not accessible** through the connected GitHub App (only the skills repo was visible). All UI kits in this system are built from the described stack (Tailwind v4 + shadcn/ui + Radix + Lucide + Geist) against the brief's feature list — not pixel-copied from source. **If the dashboard repo is reattached, treat this system as a starting point and re-verify components against the real source.**

---

## Content fundamentals

InZone's copy is **operator-grade**: short, direct, precise, and written for people who are running real money through real systems.

### Voice & tone
- **Direct and confident.** No hedging. "Hannah books calls." not "Hannah can help you book calls."
- **Operator vocabulary.** Use the domain words clients already use: *leads, pipeline, booked, no-show, CPA, spend, pacing, ICP, hook, fatigue*. Don't soften them into marketing-speak.
- **Status-first.** Labels state the state: `Booked`, `No-show`, `Connected`, `Failed`, `Pending review`, `Live`, `Paused`. Verbs go in buttons: `Approve`, `Pause`, `Retry`, `Push to ads`.
- **"You" addresses the operator**, not the end customer. "Your Hannah booked 14 calls yesterday."
- **Numbers are the story.** Where a metric exists, lead with it. `14 booked · 3 no-shows · 78% show rate`.
- **No emoji in product UI.** Role badges, status pills, and metric cards carry meaning — emoji are noise.

### Casing
- **Sentence case** for all UI copy: buttons, labels, nav, dialog titles, table headers.
  - `Approve creative` · `Push to ads` · `Commission ledger`
- **Title Case only for proper nouns and named features**: *InZone, Hannah, OpenClaw, Manus, Vapi, Puck*.
- **ALL CAPS** only for role badges (`SUPER_ADMIN`, `CLIENT_OWNER`) and system tags.
- **No trailing punctuation** on button labels or nav items.

### I vs you
- The product never says "I" — Hannah is the only first-person voice, and only inside transcripts/messages (`"Hannah: I've rescheduled you for Thursday at 2pm."`).
- The interface addresses the operator as "you" sparingly: `Your clients`, `Your Hannah`, `Ads you manage`. Prefer object-first: `Clients`, `Hannah`, `Ads`.

### Microcopy patterns
- **Empty states** state the action, not the absence. `Add your first client` — not `No clients yet`.
- **Errors** say what broke and what to do. `Vapi connection failed. Retry or check your API key.` — not `Something went wrong.`
- **Destructive actions** name what will happen. `Pause 3 campaigns` — not `Confirm`.
- **Approval flows** use "Approve / Reject / Send back" — never "Yes/No" or "OK/Cancel".
- **AI proposals** (OpenClaw suggestions) are phrased as drafts to accept, not decisions made: `Proposed: raise daily budget to $240` · `Accept` · `Dismiss`.

### Examples to match
- Nav: `Ads manager`, `Hannah`, `Leads`, `Commission`, `Territories`, `Intelligence`
- Buttons: `Push to ads`, `Approve creative`, `Run Hannah`, `Open deal room`, `Export ledger`
- Empty: `No creative pending review.` · `Connect Vapi to start Hannah.`
- Toast: `Creative approved. Pushing to Meta.` · `Hannah paused on this client.`

---

## Visual foundations

InZone's visual language is **clean, dense, operational**. It looks like a trading terminal or a professional DAW — not a marketing SaaS. The Zone gradient is the one expressive moment; everything else gets out of the way of the data.

### Color
- **Background is white** (`#FFFFFF`). No tinted surfaces at the root.
- **Primary blue `#288BC5`** is the Zone-letter blue — sampled directly from the logo. Used for CTAs, active states, links, selection.
- **Blue gradient** (`#46BBD8` → `#288BC5` → `#146AB9`) is the **signature motif**. Used for the logo, hero moments (login, empty hero states), and the OpenClaw/Hannah "AI surface" — nowhere else. Never use it on chrome, cards, or buttons.
- **Neutral scale** (`#FAFAFA` → `#0A0A0A`) carries 95% of the UI. Borders are `#E5E7EB`, subtle dividers are `#F3F4F6`, body text is `#0A0A0A`, muted text is `#6B7280`.
- **Semantic colors** map to operational states:
  - `success` `#10B981` — booked, connected, live, paid
  - `warning` `#F59E0B` — pending review, pacing off, no-show
  - `danger` `#EF4444` — failed, rejected, overdue
  - `info` `#3B82F6` — proposed, draft, scheduled
- **Role colors** (badge-only): super-admin violet · agency slate · client blue · closer amber · employee emerald.

See `colors_and_type.css` for the full token set.

### Typography
- **Geist Sans** for UI, labels, numbers (tabular).
- **Geist Mono** for IDs, phone numbers, timestamps, transcript timecodes, API keys.
- No serif. No display font. The product is type-neutral — **the numbers are the typography**.
- Type scale is tight: 12 / 13 / 14 / 16 / 18 / 20 / 24 / 32. Body is 14px. Table body is 13px. Metric figures go to 24–32px.
- **Tabular numerals** (`font-variant-numeric: tabular-nums`) are default on every number — metric cards, tables, ledgers, pacing bars.

### Spacing & density
- 4px base unit. Scale: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64.
- **Dense by default.** Table row height 40px. List item 48px. Card padding 16–20px. The admin dashboard favors information density over whitespace.
- Section gaps are 24–32px.

### Corner radii
- 4px (`sm`) — pills, badges, tiny tags
- 6px (`md`) — buttons, inputs, dropdowns
- 8px (`lg`) — cards, modals, popovers *(default)*
- 12px (`xl`) — hero panels, OpenClaw surface
- Full — avatars, role dots

### Borders
- Every card, input, and menu gets a **1px hairline border** in `#E5E7EB`. Borders do more work than shadows in this system.
- Active/focused elements get a 2px inner ring in `#288BC5` (focus) or `rgba(40,139,197,0.2)` (selection).

### Shadows
Shadows are subtle and functional — used for elevation (popovers, dropdowns, toasts), never for decoration.
- `xs` `0 1px 2px rgba(10, 14, 23, 0.04)` — resting cards (rarely used; prefer border)
- `sm` `0 2px 4px rgba(10, 14, 23, 0.06)` — hover on interactive cards
- `md` `0 8px 16px rgba(10, 14, 23, 0.08)` — dropdowns, menus, popovers
- `lg` `0 16px 32px rgba(10, 14, 23, 0.10)` — modals, command palette
- `xl` `0 24px 48px rgba(10, 14, 23, 0.12)` — toasts, onboarding spotlights

### Backgrounds & imagery
- **No hand-drawn illustrations.** No iconographic decoration. No gradients on surfaces.
- **One background pattern**: a 1px dotted grid at 4% opacity, reserved for empty states and login screens.
- **Photography** is rare; when used (client logos, staff avatars, shoot thumbnails), it's cropped tight, neutral white balance, minimal post-processing. No warm filters.
- **Territory maps** (Leaflet) use a desaturated light basemap — gray streets, white landmass — never the default OpenStreetMap colors.

### Animation & motion
- **Framer Motion with short, crisp timings.** 150ms for state changes, 200ms for enters, 250ms for modals.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-quart) for entrances; `cubic-bezier(0.4, 0, 1, 1)` (ease-in) for exits.
- **No bounce. No overshoot.** The product is operational — motion reinforces causality, not playfulness.
- **Hannah/OpenClaw "thinking" state** is the one exception: a soft gradient shimmer on the Zone gradient, 2s loop, used only while the AI is generating.
- **Hover states**: 150ms transition. Buttons darken by ~6% luminance. Cards get a 1px border shift from `#E5E7EB` to `#D1D5DB`. Rows get `#F9FAFB` fill.
- **Press states**: 50ms scale to `0.98` on primary buttons. No scale on cards/rows.

### Transparency & blur
- Used **only** for modal backdrops (`rgba(10, 14, 23, 0.4)`) and the command palette overlay.
- No glassmorphism. No `backdrop-filter: blur()` on cards or nav.

### Cards
A card in InZone is: **1px border `#E5E7EB`, 8px radius, white fill, no shadow at rest.** Padding 16–20px. Hover adds border darken + 50ms transition. That's it.
- Metric cards: 16px padding, label in 12px uppercase-tracked `#6B7280`, number in 24–32px `#0A0A0A` tabular.
- Data cards (tables, lists): border only, `divide-y` on rows.
- OpenClaw/Hannah cards: get the blue gradient border treatment (2px gradient border, `mask-composite` trick) as the sole decorative exception.

### Layout rules
- **Admin sidebar**: 240px fixed, white, 1px right border. Collapses to 56px icon rail <1280px.
- **Topbar**: 56px, sticky, white, 1px bottom border. Contains breadcrumb + global search + notifications + role switcher.
- **Content**: max-width 1440px centered when the page is content-heavy; full-width for data tables and maps.
- **Mobile admin**: the desktop chrome is dropped entirely. Mobile admin uses a **56px topbar + 64px bottom tab bar** (5 items: Ads, Hannah, Leads, Jobs, More). Desktop-style popovers become full-screen drawers; tables become card lists; multi-column dashboards become stacked sections with horizontal scroll for dense data.

---

## Iconography

InZone uses **Lucide** (via `lucide-react`) as its sole icon system. This is the shadcn/ui default and matches the Geist visual weight.

- **Stroke weight**: `1.5px` (not the Lucide default 2px). This keeps icons feeling operational, not cartoonish.
- **Default size**: `16×16` in navigation, buttons, table rows. `20×20` for empty states and section headers. `24×24` for hero moments only.
- **Color**: icons inherit text color via `currentColor`. Active sidebar icons take `--color-primary`. Status icons take the matching semantic color.
- **No emoji** anywhere in product chrome. Emoji may appear inside user-authored content (transcripts, client notes, chat messages) as plain text — never as UI.
- **No unicode decorative glyphs** (★, ✓, →) — use the Lucide equivalent (`Star`, `Check`, `ArrowRight`).
- **Role badges** are never iconified — they're text-only pills.

### Linked via CDN (not vendored)
Lucide is loaded from CDN (`https://unpkg.com/lucide-static@latest`) in the UI-kit previews. In production it's imported from `lucide-react`. Icon names referenced throughout the kits: `LayoutDashboard`, `Phone`, `PhoneCall`, `Megaphone`, `Users`, `MapPin`, `Calendar`, `DollarSign`, `TrendingUp`, `ShieldCheck`, `Sparkles` (OpenClaw), `Mic` (Hannah), `PlayCircle`, `PauseCircle`, `CheckCircle2`, `XCircle`, `AlertTriangle`, `Clock`, `Search`, `Filter`, `MoreHorizontal`, `ChevronRight`, `Settings`, `Bell`, `LogOut`.

### Substitutions & flags
- **Hannah's "waveform" marker** is a custom 4-bar animated SVG (see `assets/waveform.svg`) — substituting until the source codebase provides one.
- **OpenClaw's mark** uses `Sparkles` for now. Flag: if the real product has a custom OpenClaw glyph, swap it in.

---

## Index

Root files:
- `README.md` — this file
- `SKILL.md` — Agent Skill manifest (Claude Code compatible)
- `colors_and_type.css` — all CSS variables (color + type + spacing + radius + shadow) and semantic aliases
- `page_plan.md` — **v3 page-by-page redesign plan** for all 147 routes, split by surface (see `plan/`)

Folders:
- `assets/` — logos, waveform, favicon, background patterns
- `fonts/` — Geist Sans & Geist Mono *(loaded via Google Fonts CDN; flagged as substitution — see below)*
- `plan/` — **v3 redesign plans per surface** (admin, client, closer, employee, editor, public/auth)
- `preview/` — Design-system review cards (colors, type, spacing, components) shown in the Design System tab
- `ui_kits/` — High-fidelity UI recreations
  - `ui_kits/admin/` — Admin dashboard kit
    - `v3/index.html` — **current** editorial direction: OpenClaw as protagonist, serif italic greeting, ambient Hannah tile, whisper footer
    - `index-desktop.html` / `index-mobile.html` — earlier cockpit variants (reference only)
  - `ui_kits/client_portal/` — Client portal kit (leads, pipeline, bookings, billing)
  - `ui_kits/hannah_console/` — Hannah voice-ops console (6 tabs: Overview / History / Assistants / Tools / Schedule / Analytics)

### Font substitution flag
**Geist Sans** and **Geist Mono** are loaded from Google Fonts in this system (they're officially available there now). If a local TTF/WOFF is preferred for offline work or production matching, drop it into `fonts/` and update `colors_and_type.css` `@font-face` rules. The `font-family` name and weight axis match Vercel's official Geist release.
