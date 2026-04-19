# InZone v3 Design Language — Migration Skill

> **Purpose.** This skill gives Claude Code everything it needs to migrate the 147 remaining pages of the InZone dashboard (both admin and client portal) from the legacy kit to the **v3 "editorial AI operator"** design language that was ratified across 3 pivot pages (Admin Home, Client Portal Home, Hannah Console).
>
> The language is not "a new color palette." It's a restructuring: **fewer things per screen, OpenClaw as protagonist, Fraunces italic for emotional moments, bright layered blues, glassy floating surfaces, generous negative space.**
>
> Read this entire document before touching a page. The system only works because every surface holds every rule.

---

## 1 · The 5 principles (hold all of them, always)

| # | Principle | What it means on a page |
|---|---|---|
| 1 | **Editorial over dashboard** | Prose sentences with inline colored number pills, not KPI bento grids. A greeting is a full sentence. Section eyebrows are uppercase small-caps. Headlines are **Fraunces italic**. |
| 2 | **OpenClaw is the co-pilot** | Every page that shows data must also show OpenClaw noticing something. Usually a card with a Fraunces headline, one sentence of prose, an impact pill (`+6.4%`), and Skip/Approve. Never a wall of AI suggestions — one at a time, swipeable. |
| 3 | **Four things, max** | Each screen commits to four primary moves. Everything else becomes a whisper footer (link-style buttons at the bottom) or the OpenClaw proposal rail. If you can't cut to four, cut the page in two. |
| 4 | **Atmosphere, not flat** | The Backdrop component sits behind every page. Cards float with soft blue shadows. Sidebar is a **floating glass panel**, not a wall. Avoid solid grey fills. |
| 5 | **Type hierarchy is non-negotiable** | `Fraunces` italic for emotional headlines. `Geist` for UI. `Geist Mono` for data fragments (times, phone numbers, IDs, percentages inside tables). Never mix these up. |

---

## 2 · File structure — how v3 pages are organized

Every v3 page lives under `ui_kits/<surface>/v3/` and follows **exactly this layout**:

```
ui_kits/<surface>/v3/
├── index.html           # shell + Babel script tags + App component
├── tokens.jsx           # copy verbatim from ui_kits/admin/v3/tokens.jsx
├── Backdrop.jsx         # copy verbatim from ui_kits/admin/v3/Backdrop.jsx
├── SidebarSoft.jsx      # copy; edit `active: true` to the right nav item
├── <SurfaceHero>.jsx    # the big editorial greeting/headline block
├── <SurfaceTab1>.jsx    # one file per tab or major section
├── <SurfaceTab2>.jsx
└── ...
```

**Rules:**
- **Never invent new tokens.** Always `import { T, Ico, grainSVG } from window` (they attach globally via `Object.assign(window, ...)` at end of `tokens.jsx`).
- **One component per file.** Attach to `window` at the bottom: `Object.assign(window, { HannahHero, PillNum });`.
- **No `const styles = {}`** name collisions — style objects must be uniquely named (`hannahHeroStyles`, `portalTileStyles`) or use inline `style={}`.
- **Script tag order in `index.html` matters** — tokens first, Backdrop + Sidebar next, then surface-specific components, then the `<App/>` script at the bottom.

---

## 3 · Tokens — the vocabulary

All values come from `tokens.jsx`. **Do not ever hardcode hex values** — use `T.xxx`.

### Color

```
T.bgBase     #F2F6FB   page background
T.bgTint     #EAF3FC   deeper zone tint
T.surface    #FFFFFF   floating card surface
T.hair       #E8ECF2   borders
T.hairSoft   #EEF1F6   inner dividers

T.ink        #0C1222   primary text
T.ink2       #3A4258   secondary text
T.muted      #6B7388   tertiary text
T.mute2      #96A0B4   quaternary text
T.whisper    #C6CEDB   near-background text

T.blue       #2B8FD1   brand mid
T.blueBright #46BBD8   brand light
T.blueDeep   #0F6FBD   brand deep (ALWAYS for OpenClaw eyebrows)
T.blueInk    #0A4F8A   brand darkest
T.blueTint1  #E8F3FB   pale blue fill
T.blueTint2  #D5EAF9   mid blue fill
T.blueTint3  #BBD9F2   strongest blue fill

T.zoneGrad      linear-gradient(135deg, #46BBD8, #2B8FD1, #0F6FBD)
T.zoneGradSoft  soft version of same
T.glow          dual radial glows (top-right + top-left)

T.good/goodTint  #17A674 / #E3F6ED
T.warn/warnTint  #D28B1F / #FBF1DE
T.bad/badTint    #D14A52 / #FBE7E9
```

### Radii

`T.rSm: 8` (chips, small controls) · `T.rMd: 14` (mid cards) · `T.rLg: 20` (hero cards) · `T.rXl: 28` (feature cards)

### Shadows

`T.shadowCard` for regular cards · `T.shadowFloat` for elevated · `T.shadowHero` for gradient heroes.

---

## 4 · Typography rules

Load in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500;1,9..144,600&display=swap" rel="stylesheet"/>
```

| Use | Font | Size | Weight | Style | Letter-spacing |
|---|---|---|---|---|---|
| Editorial headline (hero) | Fraunces | 48 | 400 | **italic** | -0.02em |
| Medium editorial (card titles) | Fraunces | 22–26 | 400/500 | **italic** | -0.02em |
| Hannah's spoken lines (transcript) | Fraunces | 16 | 500 | **italic** | -0.005em |
| UI body | Geist | 13–14 | 400/500 | normal | -0.005em |
| Eyebrow (UPPERCASE) | Geist | 11–12 | 600 | normal | **0.04–0.06em** |
| Numbers in tables / times / phone | Geist Mono | 11–13 | 500/600 | normal | 0 |
| Lead's spoken lines (transcript) | Geist | 14.5 | 400 | normal | -0.005em |

**Never** use system sans, Arial, Inter, or the default serif stack.

### The `<PillNum>` pattern
Inline numbers in prose get a colored pill background. Either `rgba(255,255,255,0.18)` on dark hero, or `T.blueTint1` on white surfaces.

```jsx
const PillNum = ({ children }) => (
  <span style={{
    color: 'inherit', fontWeight: 600,
    background: 'rgba(255,255,255,0.18)',
    padding: '1px 7px', borderRadius: 5,
    boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
  }}>{children}</span>
);
```

---

## 5 · The shell (applies to every admin + portal page)

### Layout

```
┌───────────┬────────────────────────────────────────────┐
│           │  search pill ────────────────── bell icon  │ (top chrome, 20px top padding)
│ Sidebar   │                                            │
│ (220px,   │  <Tabs>                                    │ (underline tabs, 28px gap, NOT pills)
│  sticky,  │                                            │
│  floating)│  <Content, max-width 1180-1200px>          │
│           │     Hero / editorial greeting              │
│           │     Grid of 1-2 tiles                      │
│           │     Whisper footer                         │
└───────────┴────────────────────────────────────────────┘
```

### Backdrop
Always render `<Backdrop/>` as the first child of `<body>`:
- Page base `T.bgBase`
- Radial glow top-right (cyan)
- Radial glow bottom-left (pale blue)
- Abstract zone-curve SVG at 50% opacity
- Grain overlay (multiply blend)

### Sidebar
Floating glass pills, **no group labels, no count badges.** Flat nav list. Live indicators are 7px green dots with a glow. Each page sets one item `active: true`.

Nav items canonical order (don't reorder without approval):
`Home · OpenClaw · Hannah · Clients · Ads · Creative · Intelligence · Pipeline · Commission`

### Top chrome
- Search pill: 440px max-width, glassy `rgba(255,255,255,0.7)`, pill radius 999, ⌘K hint
- Bell icon: 38px circle, glassy, 7px dot for notifications
- 32px bottom margin before tabs/content

### Underline tabs
- 28px horizontal gap
- 13px font, 500 weight (600 when active)
- Active: `T.ink` color + 2px `T.blueDeep` underline
- Inactive: `T.muted`
- Right-aligned meta like `"Vapi · v28.0"` in mono

---

## 6 · The 7 component patterns

These are the reusable Lego blocks. **Every page is composed of these.** If a design needs something not on this list, flag it for design review.

### 6.1 · Editorial Hero
*Gradient card with Fraunces italic headline, prose summary with PillNums, optional ambient decoration (waveform / glyph).*

Pattern: `ui_kits/hannah_console/v3/HannahHero.jsx` (gradient variant) · `ui_kits/client_portal/v3/PortalBrief.jsx` (white variant)

### 6.2 · OpenClaw Proposal Card
*One-at-a-time proposal with Fraunces headline, body paragraph, impact pill, Skip/Approve, pagination dots.*

Pattern: `ui_kits/hannah_console/v3/HannahProposals.jsx`

### 6.3 · Calm Rows List
*Vertical list of items. Each row: leading visual (icon / mini-waveform / time) → name + meta → outcome pill → duration/CTA. No table borders — use thin `T.hairSoft` row dividers.*

Pattern: `ui_kits/hannah_console/v3/LiveCalls.jsx`, `ui_kits/client_portal/v3/PortalTiles.jsx`

### 6.4 · Transcript Panel
*Hannah's lines in Fraunces italic 16px, lead's in Geist regular 14.5px, gutter labels in small uppercase.*

Pattern: `ui_kits/hannah_console/v3/HistoryTab.jsx`

### 6.5 · Compact Funnel
*5–6 horizontal bars, gradient fills, mono numbers right-aligned.*

Pattern: `FunnelMini` inside `HannahProposals.jsx`

### 6.6 · Whisper Footer
*Secondary actions as link-style buttons in a glassy strip. Eyebrow says "Looking for something else?" in italic Fraunces.*

Pattern: bottom of `ui_kits/client_portal/v3/index.html` App component

### 6.7 · Detail Drawer (right-side panel)
*Two-column split: list on left (420px), content panel on right (flex 1). Both glassy cards, both have headers with Fraunces titles.*

Pattern: `HistoryTab` in `ui_kits/hannah_console/v3/HistoryTab.jsx`

---

## 7 · Semantic color usage

Pills and badges use these pairings **only**:

| State | fg | bg |
|---|---|---|
| Success / Booked / Qualified | `T.good` | `T.goodTint` |
| Info / New / Scheduled | `T.blueDeep` | `T.blueTint1` |
| Warning / Contacted / Draft | `T.warn` | `T.warnTint` |
| Error / Declined / Failed | `T.bad` | `T.badTint` |
| Neutral / No answer / Paused | `T.muted` | `rgba(150,160,180,0.12)` |

Pill style:
```jsx
{
  fontSize: 10.5, fontWeight: 600, color: fg, background: bg,
  padding: '3px 8px', borderRadius: 12,
  letterSpacing: '0.02em', textTransform: 'uppercase',
}
```

---

## 8 · The 5 copywriting rules

1. **Greetings are full sentences.** *"Good afternoon, Kieran. A strong week for Apex Roofing."* not *"Hi Kieran"*.
2. **Numbers are woven in.** *"412 calls today across your 14 clients."* not *KPI card: 412 | KPI card: 14*.
3. **OpenClaw speaks like a colleague.** *"Tighten the HVAC objection rebuttal"* not *"Recommendation ID #RE-2341: Update prompt template v3.1"*.
4. **Outcome labels are verbs/nouns, not codes.** *Booked · Scheduled · Declined · No answer*. Never *STATUS_BOOKED* or *outcome_01*.
5. **No emojis.** Ever. Use icons from `Ico` object.

---

## 9 · The page migration checklist

For every legacy page you migrate:

- [ ] Read the legacy page end-to-end. Note every feature (don't lose anything real).
- [ ] Create `ui_kits/<surface>/v3/` directory.
- [ ] Copy `tokens.jsx`, `Backdrop.jsx`, `SidebarSoft.jsx` from `ui_kits/admin/v3/`.
- [ ] Edit SidebarSoft to set the right `active: true` nav item.
- [ ] Identify the **4 things** this page must do. Write them down before coding.
- [ ] Sketch which of the 7 component patterns map to those 4 things.
- [ ] Write hero component (editorial greeting with prose + PillNums).
- [ ] Write the 2-3 primary tiles as separate component files.
- [ ] Everything else goes in the whisper footer OR becomes an OpenClaw proposal.
- [ ] Wire it all up in `index.html`.
- [ ] Verify: Fraunces italic loads, Geist Mono loads, sidebar floating, Backdrop visible, no hardcoded hex values, no KPI bento grid, max 1180px content width.

---

## 10 · The 147-page migration plan

Pages are grouped by surface. Each group shares a sidebar active state and can reuse components from its first page.

### 10.1 · Admin surfaces (~85 pages)

| Group | Pages | First page to build | Shared components |
|---|---|---|---|
| **Home** | `/admin` (✅ done) | — | SupportingTiles, OpenClawBrief |
| **OpenClaw** | `/admin/openclaw` + 8 sub-pages (console, proposals, learnings, reviews, etc.) | `/admin/openclaw` | OpenClawProposal (reuse from Hannah) |
| **Hannah** | ✅ Overview + History done · Assistants · Tools · Schedule · Analytics · transcript detail | Assistants tab next | LiveCalls, HannahHero (reuse) |
| **Clients** | `/admin/clients` list · detail · settings · billing · integrations (~15 pages) | Clients list | CalmRows, DetailDrawer |
| **Ads** | `/admin/ads` list · campaign detail · creative library · audience · testing · reporting (~20) | Ads list | CalmRows, CompactFunnel |
| **Creative** | approval queue · detail · library · templates (~12) | Creative queue | DetailDrawer, OpenClawProposal |
| **Intelligence** | dashboards · reports · alerts · sources (~15) | Intelligence home | EditorialHero, CompactFunnel |
| **Pipeline** | kanban · deal detail · reporting (~10) | Pipeline kanban | **New pattern needed: Kanban column — flag to design** |
| **Commission** | overview · by-client · by-month · statement (~5) | Commission overview | CalmRows, EditorialHero |

### 10.2 · Client portal surfaces (~62 pages)

| Group | Pages | First page to build | Shared components |
|---|---|---|---|
| **Home** | `/portal` (✅ done) | — | PortalBrief, PortalTiles |
| **Activity** | feed · filters · single-event (~6) | Feed | CalmRows |
| **Leads** | list · detail · notes · conversation (~10) | List | DetailDrawer, TranscriptPanel |
| **Bookings** | calendar · list · detail · no-shows (~8) | Calendar | **New pattern needed: Calendar — flag to design** |
| **Ads** | performance · creatives · approvals (~15) | Performance | EditorialHero, CompactFunnel, OpenClawProposal |
| **Reports** | weekly · monthly · custom (~10) | Weekly | EditorialHero (prose report!) |
| **Team & billing** | team · plan · invoices · integrations (~8) | Team | CalmRows |
| **Settings** | profile · notifications · api · branding (~5) | Profile | Simple form pattern |

### 10.3 · Build order

**Phase A — finish Hannah** (before anything else): Assistants · Tools · Schedule · Analytics tabs. Completes the Hannah console as the reference surface.

**Phase B — build 2 more pivots:** Clients detail page · Ads campaign detail. Confirms that the 7 patterns cover realistic complexity before scaling.

**Phase C — roll out by surface group,** one at a time, in this order: Clients → Ads → Creative → Intelligence → Commission → Pipeline → (then all portal).

**Phase D — flag design-review items:** Pipeline kanban, Bookings calendar, any Tools/Schedule config UIs. These need new patterns, not just reshuffled existing ones.

---

## 11 · What to do when you get stuck

- **"The legacy page has 14 features and I can't fit them in 4 things."** Cut the page in two. Check whether the legacy page is actually 2 tasks glued together — usually yes.
- **"There's no OpenClaw angle for this page."** There's always one. Ask: what would OpenClaw notice about this data?
- **"The existing code uses a component I don't see in v3."** Don't port it — rebuild from patterns. Legacy `StatusPill`, `MetricCard`, `Button` all have v3 equivalents inline.
- **"A data table is unavoidable."** Use the Calm Rows pattern with mono numbers — NOT `<table>`. If the user genuinely needs a sortable grid, flag it for design review.
- **"I need a new color."** You don't. Use `T.*` values. If something truly can't fit, ask first.

---

## 12 · Golden references

**Canonical v3 files — read these before writing anything:**

- `ui_kits/admin/v3/index.html` — admin home, the canonical atmosphere
- `ui_kits/admin/v3/tokens.jsx` — the only source of truth for tokens + icons
- `ui_kits/admin/v3/Backdrop.jsx` — always-on atmospheric background
- `ui_kits/admin/v3/SidebarSoft.jsx` — floating glass sidebar
- `ui_kits/admin/v3/OpenClawBrief.jsx` — editorial greeting hero
- `ui_kits/client_portal/v3/index.html` — client-branded variant of the shell
- `ui_kits/client_portal/v3/PortalBrief.jsx` — white (non-gradient) hero variant
- `ui_kits/hannah_console/v3/HannahHero.jsx` — gradient hero with waveform
- `ui_kits/hannah_console/v3/HistoryTab.jsx` — transcript + calm-rows list pattern
- `ui_kits/hannah_console/v3/HannahProposals.jsx` — one-at-a-time OpenClaw card
- `ui_kits/hannah_console/v3/LiveCalls.jsx` — live rows with mini waveforms

---

**End of skill.** Every migrated page should feel like it's from the same product as the 3 pivots above. When in doubt, open one of the canonical files and match its rhythm.
