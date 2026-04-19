# InZone v3 Page Plan

> Every authenticated page in InZone Business OS, redesigned in the **v3 editorial language** defined in `ui_kits/admin/v3/`.
>
> This is a planning document — not code. For each page it captures:
> **WHAT** it does (purpose + data + actions), **HOW** it becomes v3 (the editorial move), and **NOTES** (edge cases, mobile, gotchas).
>
> **Total pages planned:** 129 authenticated + 18 public / auth / onboarding = **147 routes**.

---

## The v3 language — one-paragraph reminder

**Mood.** Warm-white ground, blue-gradient only for the logo + one primary action per page. Pages breathe. Dense data is earned, not decorative.

**Typography.** Geist for UI. **Fraunces italic for editorial moments** — greetings, empty states, proposal rationales, decision prompts. Geist Mono for numbers and IDs.

**Shape of a page.** Every page has **one of four postures**:
1. **Editorial** — a human greeting-like page with prose, one hero, optional quiet footer. (Overviews, landings.)
2. **Workbench** — two-pane or three-pane surface where the operator actually does work. (Ads manager, appointment setter, test tracker.)
3. **Ledger** — tabular surface with filters, selection, bulk actions. (Payroll, commission, leads, transcripts.)
4. **Detail** — record page: summary header + tabs or stacked sections. (Lead detail, client detail, staff profile.)

**Hero per page.** One hero element max: the greeting, or the primary metric, or the primary record header. Everything else is secondary.

**OpenClaw is the narrator.** Any place the product has an opinion (recommendation, proposal, warning, insight) is signed by OpenClaw in Fraunces italic and has a primary CTA.

**Restraint.** If a page is pure utility (settings, API credits, backup), skip the editorial. Bare grid + tokens + mono readouts.

---

## Page-plan sections

The plan is split into six files so each surface is independently editable:

| File | Surface | Routes |
|---|---|---:|
| `plan/01-admin.md` | Admin Dashboard (`/admin/*`) | 89 |
| `plan/02-client-portal.md` | Client Portal (`/portal/*`) | 18 |
| `plan/03-closer.md` | Closer Portal (`/closer/*`) | 7 |
| `plan/04-employee.md` | Employee Portal (`/employee/*`) | 15 |
| `plan/05-editor.md` | Editor Portal (`/editor/*`) | 2 |
| `plan/06-public-auth-onboarding.md` | Login / invite / onboarding / deal rooms / status | 16 |

Each file is a sequence of `### <route>` blocks with `WHAT / HOW / NOTES` fields.

---

## Reusable v3 page patterns

Five patterns cover **>95% of pages**. Any page plan just references a pattern + its page-specific overrides.

### Pattern A · Editorial overview *(hero + whisper footer)*
Used by: top-level surface homes (admin overview, client portal home, employee home, closer home).

- **Chrome.** Sidebar (glass pills, no group labels, no count badges). Topbar is a glass search pill + client switcher + OpenClaw bell.
- **Body.**
  1. Fraunces italic greeting with 2 sentences of prose. Numbers woven inline with colored spans (good / bad / accent).
  2. **One hero tile.** Either an OpenClaw proposal card (Fraunces, "Review with me →"), or a Hannah ambient tile (gradient, "Listen live"), or a primary KPI only if no AI opinion exists today.
  3. **Whisper footer.** 4–6 link-style buttons in uppercase micro-letterspace, pointing to the rest of the surface. No badges, no numbers. These are escape hatches, not dashboards.
- **Never.** More than one hero. Metric tiles above the fold. KPI grids with trend arrows.

### Pattern B · Workbench *(two-pane or three-pane)*
Used by: ads-manager, appointment-setter, intelligence/*, test-tracker, analyser, recommendations, landing-pages editor, learning, manus-chat.

- **Left rail** (240px, optional): record list / filter tree / tab navigator.
- **Center** (fluid): the actual work surface. Typically a card stack or a single large canvas (prompt editor, chart, table).
- **Right rail** (320px, optional): context / transcript / AI notes / history.
- **Header strip.** Small eyebrow (surface name in uppercase micro) + Fraunces italic page title + primary action on the right.
- **Editorial move.** When the workbench has a recommendation, OpenClaw speaks from the right rail as a signed note with a "Propose a fix →" CTA.
- **Mobile.** Collapse to a single pane with a bottom sheet for the other two. Sticky action bar.

### Pattern C · Ledger *(table / list / kanban)*
Used by: leads, contacts, transcripts, commission-ledger, payroll, injection-log, queue, ad-spend, invoicing, batches, accounts list, members, staff list, recent-leads, approvals queue, pipeline (list view).

- **Header.** Eyebrow + title + **count written as a sentence** ("47 open proposals · 3 need you today").
- **Controls.** Glass search pill, 2–4 pill filters, a "view" switch only if multiple views exist. No chart-on-top unless the table IS the chart's drill-down.
- **Table / list.** Monospaced numbers. Role badges where relevant. Row actions on hover; mobile shows them in a bottom action sheet via long-press.
- **Empty state.** Fraunces italic one-liner. "Nothing here yet — nothing's wrong." Optional soft CTA.
- **Bulk.** Selection mode replaces the filters row with a floating action bar on shadow-float.

### Pattern D · Detail record *(summary + tabs or stacked sections)*
Used by: lead/[id], account/[id], industry/[id], staff/[id], invoice detail, contract detail, payroll run, script detail, editor job detail, booking detail.

- **Hero strip.** Large Fraunces italic record name + monogram + 2–4 inline metadata chips (owner, territory, MRR, state).
- **Primary action** on the right — pill, Zone gradient. Max ONE primary action.
- **Body tabs** (if >3 sections): "Overview · Activity · Settings · Danger" — standard shapes. Tabs are quiet underline-style, not pills.
- **Activity feed** always at the bottom or in a secondary tab: reverse-chronological, each entry one line + timestamp + actor. No emoji; icons from Lucide at 16px.
- **Dangerous actions** are hidden behind a disclosure, always warm-red, confirmation modal.

### Pattern E · Utility *(settings, system, credits)*
Used by: settings/*, system/*, api-credits, backup-restore, error log, schedule, cron admin, role management.

- **Bare grid, no editorial moments.** Plain eyebrow + plain title + plain stacked form sections.
- Numbers and IDs mono. Copy-to-clipboard affordances on every ID/secret. Destructive toggles confirmed inline.
- **OpenClaw never speaks here.** These are purely operator-driven. Silence is correct.

---

## Cross-cutting rules

- **Role badges.** Always use the role-colors scale from `colors_and_type.css`. Role never inferred from row position.
- **Per-client scoping.** Every admin page respects the current client in the switcher. Pages that are agency-global (staff, payroll, industries, territories) show the client switcher disabled with a quiet note: "Agency-wide · not scoped to a client."
- **Dual-platform contract.** Admin pages ship desktop + mobile as independent designs. Mobile uses bottom tab bar (5 slots: Home · Clients · Hannah · Approvals · More), full-screen drawers instead of popovers, card lists instead of tables.
- **Landing pages.** Puck editor stays mobile-first — it's the only surface that does.

---

## Read next

Start with `plan/01-admin.md`.  Each surface file is self-contained.
