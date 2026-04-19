# Admin Dashboard · v3 page plan

All 89 pages under `/admin/*`. Grouped by functional cluster.

Legend: **P** = Pattern (A editorial / B workbench / C ledger / D detail / E utility).

---

## Cluster 1 · Surface homes

### `/admin` — Overview **[P: A editorial]**
- **WHAT.** Agency operator's first screen. Current cockpit shows 6 KPIs (clients, leads, Hannah calls, campaigns, pipeline success, pending approvals) + 30-day lead chart + recent pipelines + recent leads.
- **HOW.** Replace the 6-KPI bento with the v3 editorial greeting: *"Good afternoon, Kieran. Hannah booked 47 demos overnight — a lift of 9%. Apex Roofing leads today; Solar Bay needs attention. I've drafted three prompt changes expected to lift conversion ~6%. Ready?"* — signed by OpenClaw, with one primary "Review with me" CTA. Whisper footer links to the five surface groups (Clients · Ads · Hannah · Intelligence · Money). Chart moves to `/admin/performance`.
- **NOTES.** Keep `pipelineJobCounts`, `pendingApprovals`, `newLeadsThisMonth` etc. as data; they stop being tiles and become inline numeric highlights inside the greeting prose. Mobile: same greeting but 2 sentences, no footer — bottom tab bar covers nav.

### `/admin/intelligence` — Intelligence hub **[P: A editorial]**
- **WHAT.** Landing page for the 7 intelligence pillars (ICP, hooks, competitors, seasonal, objections, fatigue, sequences, strategy).
- **HOW.** Single serif italic sentence: *"Here's what I've learned this week about your market."* Beneath: 3 cards (not 7) — the top 3 pillars with new insight since last visit. Whisper row links to the other pillars.

---

## Cluster 2 · Ads + Creative

### `/admin/ads-manager` — Ads Manager **[P: B workbench]**
- **WHAT.** `AdsManagerClient` (39KB) — the full Meta/Google/TikTok ad manager. Campaign tree on the left, ad set table in the middle, creative preview + spend on the right.
- **HOW.** Three-pane workbench. Left rail: account picker (pill filters Meta · Google · TikTok) + campaign tree. Center: ad set table with monospaced spend, CPL, CTR. Top-right of the canvas: **OpenClaw strip** — "Budget recs · 3 ready." Click opens the recommendations workbench (below).
- **NOTES.** Preserve bulk select + pause/activate/duplicate flows. Ad preview becomes a quiet card, no shadow — it's data, not decoration.

### `/admin/ad-spend` — Ad spend tracker **[P: C ledger]**
- **WHAT.** Daily spend per account, with budget caps + overspend alerts.
- **HOW.** Ledger with "This week · $42,810 across 12 accounts · 2 tripped cap" as the header sentence. Table: account · budget · today · MTD · cap state (healthy/watch/at risk pill).
- **NOTES.** Cap state chips use semantic tokens, never accent blue.

### `/admin/approvals` — Creative approval queue **[P: C ledger]**
- **WHAT.** Batches of creatives awaiting approval. Status: PENDING_REVIEW → APPROVED/REJECTED/REVISION_REQUESTED.
- **HOW.** Queue written as sentence: *"3 batches ready for you. Apex Roofing is oldest — 4 hours."* Cards stacked (not table) — each card shows the batch's top 3 creatives as thumbnails + approve/reject/note actions. Keyboard shortcuts (A / R / N).
- **NOTES.** This is the highest-velocity approval surface — optimize for momentum. Sound on approve (optional · off by default).

### `/admin/batches` — Batches list **[P: C ledger]**
- **WHAT.** Historical approval batches.
- **HOW.** Plain ledger. Date · client · size · state · reviewer · turnaround-time. No editorial.

### `/admin/recommendations` — OpenClaw budget recs **[P: B workbench]**
- **WHAT.** `RecommendationsClient` (30KB) — budget + creative recommendations. Accept / adjust / reject.
- **HOW.** Each recommendation is a **card-wide Fraunces statement**: *"Apex Roofing is overspending on weekday evenings. Shift $120/day to weekend mornings — expected lift +11%."* + approve / adjust / dismiss. One at a time, swipe deck — not a dense list.
- **NOTES.** The existing "adjust" slider stays, but lives inside a drawer opened from the card.

### `/admin/creatives` *(inferred – via `/api/admin/creatives`)* — Creatives library **[P: C ledger]**
- **WHAT.** All creatives (image + video) filtered by account, status.
- **HOW.** Grid of tiles (not table). Lazy-loaded. Filter pills: client · format · state (pending/approved/live/retired). Click tile → detail sheet with landing page it powers.

### `/admin/ab-tests` — A/B test dashboard **[P: B workbench]**
- **WHAT.** `ABTestsClient` (44KB) — running tests, stats, winner declarations.
- **HOW.** Left rail: running/ended/archived tests. Center: selected test chart + variant table. Right rail: OpenClaw verdict — *"Variant B is winning with 87% confidence. Another 3 days at current pace seals it."*

### `/admin/test-tracker` — Test tracker + strategy **[P: B workbench]**
- **WHAT.** `TestTrackerClient` (63KB) + `StrategyPanel` — the mega test-tracker page.
- **HOW.** Three-pane. Left: test queue. Center: selected test — hypothesis, variants, timeline. Right: strategy notes (Fraunces serif), editable. Hero strip at top: "Live experiments · 14 · next verdict Apr 22."

### `/admin/landing-pages` — Landing pages list **[P: C ledger]**
- **WHAT.** All landing pages across clients.
- **HOW.** Ledger. Columns: client · slug · variant · conversions · state. "+ New landing page" primary (opens Puck).

### `/admin/landing-pages/[id]/edit` — Puck editor **[P: B workbench, full-bleed]**
- **WHAT.** Puck block editor for landing pages.
- **HOW.** Puck canvas is full-bleed. Top strip: back · page name · device toggle · Save/Deploy (primary). Side-panel stays Puck-native. **No** v3 editorial chrome inside the canvas — it's the user's workspace.

---

## Cluster 3 · Hannah / Appointment setter

### `/admin/appointment-setter` — Hannah console **[P: B workbench w/ tabs]**
- **WHAT.** Hannah voice console — 6 sub-tabs (Overview · History · Assistants · Tools · Schedule · Analytics) via `AppointmentSetterClient` + sub-clients (`PromptTab`, `StatsTab`, `TranscriptsTab`, `ABTestingTab`, `AgentConfigTab`, `SimulationsTab`, `SequencesTab`).
- **HOW.** This is already the `ui_kits/hannah_console/` canonical kit. Keep the 6-tab structure. **Overview** tab is editorial: *"Hannah ran 412 calls today. Answer rate 96%. She's on a roll."* + ambient waveform hero. Other tabs are workbench pattern:
  - **History** → transcripts table + playback drawer.
  - **Assistants** → Vapi assistant config (voice, model, tools). Left rail of assistants, center config form.
  - **Tools** → tool catalog (function definitions). Card grid.
  - **Schedule** → calendar grid + availability windows.
  - **Analytics** → charts + cohort table.
- **NOTES.** OpenClaw lives top-right always with "3 prompt proposals ready."

### `/admin/caller` — Hannah caller dashboard **[P: B workbench]**
- **WHAT.** Live calls + recent calls + prompt mgmt (separate from appointment-setter historically — the route exists).
- **HOW.** Prefer merging into `/admin/appointment-setter`. If kept standalone: workbench with live-calls list on left, selected call on right (transcript streaming in Fraunces italic when it's Hannah speaking, Geist regular when lead speaks — subtle but makes transcripts readable).

### `/admin/call-analytics` — Hannah analytics **[P: B workbench]**
- **WHAT.** Deeper call analytics — outcome breakdown, duration histograms, cohort trends.
- **HOW.** Header sentence: *"Last week: 2,114 calls, 496 booked, cost per booking $14.20 — best week this quarter."* + 3 charts + cohort table. No tile grid.

### `/admin/analyser` — Transcript analyser **[P: B workbench]**
- **WHAT.** `AnalyserClient` (29KB) — paste transcript or pick recent call, Claude analyzes, returns insights.
- **HOW.** Left rail: recent transcripts + "Paste new" button. Center: selected transcript w/ highlighted moments. Right rail: Claude's analysis as prose (Fraunces italic lede, Geist body).

### `/admin/injection-log` — Tool injection log **[P: C ledger]**
- **WHAT.** When Hannah's tools fire (book, collect info, transfer), logged here.
- **HOW.** Plain ledger. Time · call ID · tool · args summary · outcome. Utility posture, no editorial.

---

## Cluster 4 · Leads & Pipeline

### `/admin/leads` — Leads list **[P: C ledger]**
- **WHAT.** All leads across all clients. Filter by source, status, score, client.
- **HOW.** Ledger with filter pills. Header sentence with count + fresh-today count. Row: name + account + source badge + score chip + status + last-contact time.

### `/admin/leads/[leadId]` — Lead detail **[P: D detail]**
- **WHAT.** Single lead: contact info, call history, pitch-deck versions, score history, owner.
- **HOW.** Hero: large Fraunces italic name + monogram + inline chips (source · score · owner · client). Primary action: "Force call" or "Open deck". Tabs: Overview · Calls · Deck versions · Activity · Danger.

### `/admin/leads/[leadId]/deck/[version]` — Lead pitch deck viewer **[P: D detail, full-bleed]**
- **WHAT.** Read-only view of a pitch deck version sent to this lead.
- **HOW.** Full-bleed deck viewer (reuse `deck_stage`). Top strip: back + version label + sent-at. Dark stage, but chrome stays light.

### `/admin/pipeline` — Pipeline overview **[P: C ledger]**
- **WHAT.** All active pipelines (content generation, research, etc.).
- **HOW.** Ledger + state breakdown chip row. Header: "14 active · 2 stuck · 38 completed today."

### `/admin/pipeline/sales` — Sales pipeline **[P: C ledger, kanban variant]**
- **WHAT.** `SalesPipelineClient` — kanban of leads by stage.
- **HOW.** Kanban pattern: stages across the top, cards below. Drag-drop stage changes. Quiet columns (no gradient headers); cards are standard v3 cards with the lead's monogram + score + owner.

### `/admin/contacts` + `/admin/contacts/[id]` — Contacts **[P: C + D]**
- **WHAT.** Thin CRM — contacts roster + detail. Currently `page.tsx` is 116 bytes so minimal.
- **HOW.** Ledger of contacts. Detail page: Pattern D. Lower priority; build minimal.

### `/admin/queue` — Background job queue **[P: E utility]**
- **WHAT.** Running/queued/failed jobs.
- **HOW.** Utility. Mono IDs, state dots, retry/pause buttons. No editorial.

---

## Cluster 5 · Intelligence layer

All under `/admin/intelligence/*`. **All Pattern B workbench.** Each has a left rail of records, a center detail area, and Fraunces italic commentary from OpenClaw on the right.

### `/admin/intelligence/icp` — ICP profiles
- **WHAT.** `IcpClient` — ideal customer profiles per client/industry.
- **HOW.** Left: client/industry selector. Center: ICP document (editable Fraunces body). Right: Hannah's call evidence that refined the ICP.

### `/admin/intelligence/hooks` — Hook bank
- **WHAT.** `HookBankClient` (19KB) — library of opening hooks used in ads + calls.
- **HOW.** Grid of hook cards. Filter by performance. Click → edit / retire / duplicate.

### `/admin/intelligence/competitors` — Competitor watch
- **WHAT.** `CompetitorClient` — tracked competitors + their ads.
- **HOW.** Left: competitor list. Center: competitor's ad library grid. Right: OpenClaw takeaways.

### `/admin/intelligence/seasonal` — Seasonal calendar
- **WHAT.** `SeasonalClient` — seasonal demand patterns by industry.
- **HOW.** Full-width calendar strip (12 months) + seasonality heat bar under each industry. Click → detail drawer.

### `/admin/intelligence/objections` — Objection handling
- **WHAT.** `ObjectionsClient` — common objections + rebuttals + evidence.
- **HOW.** Left: objection list (ranked by frequency). Center: rebuttal editor. Right: transcript excerpts.

### `/admin/intelligence/fatigue` — Creative fatigue
- **WHAT.** `FatigueClient` — which creatives are fatiguing + when to retire.
- **HOW.** Grid of creative tiles sorted by fatigue score, warmth gradient behind the tile maps to state (green → amber → red).

### `/admin/intelligence/sequences` — Follow-up sequences
- **WHAT.** `SequencesClient` — SMS/email follow-up flows.
- **HOW.** Left: sequence list. Center: flow diagram (nodes + edges). Right: performance.

### `/admin/intelligence/strategy` — Strategy notes
- **WHAT.** `StrategyClient` — strategic narrative per client.
- **HOW.** Single-pane Fraunces-heavy document editor. This is **the** editorial-language moment — Kieran's strategy written as prose. "Markdown + inline citations to calls/ads."

### `/admin/intelligence/insights` — Insights feed
- **WHAT.** `InsightsClient` — timeline of OpenClaw insights.
- **HOW.** Chronological feed of signed-by-OpenClaw notes, Fraunces lede + supporting data. Each has a "Mark as acted on" pill.

### `/admin/industry-patterns` — Industry funnel patterns
- **WHAT.** Funnel + Sankey panels per industry — how leads flow from ad → booking.
- **HOW.** Industry selector chip row. Funnel chart + Sankey stacked. Header sentence: "HVAC converts fastest (12 days). Roofing has the biggest drop at booking → show."

---

## Cluster 6 · Industries

### `/admin/industries` — Industries list **[P: C ledger]**
- **WHAT.** `IndustriesClient` — list of industries, launch/lifecycle state.
- **HOW.** Ledger. Name · state · accounts using · last research run. "+ New industry" primary.

### `/admin/industries/[id]` — Industry detail **[P: D detail]**
- **WHAT.** Industry deep-dive. Research state, mass-desire v1/v2, trackability, launch button.
- **HOW.** Hero: industry name (Fraunces italic), inline chips. Tabs: Research · Mass desire · Lifecycle · Launch.

### `/admin/industries/[id]/lifecycle` — Lifecycle stages editor **[P: B workbench]**
- **WHAT.** Edit the lifecycle stages (stages, copy, sorts, activate).
- **HOW.** Left: stage list (reorderable). Center: selected stage editor (copy + assets). No hero — utility-leaning but not pure utility.

---

## Cluster 7 · Clients / Accounts

### `/admin/accounts` — Accounts list **[P: C ledger]**
- **WHAT.** All agency clients.
- **HOW.** Ledger with MRR · state · health pill · owner.

### `/admin/accounts/[id]` — Account detail **[P: D detail]**
- **WHAT.** Single client's full profile: meta settings, landing pages, assets, ICP refinements, pixel test, fatigue behavior, gate override.
- **HOW.** Hero + monogram. Tabs: Overview · Ads · Assets · ICP · Pixel · Settings · Danger. OpenClaw strip on Overview summarizing this client's week.

### `/admin/onboarding` — Generate onboarding invite **[P: E utility]**
- **WHAT.** Admin clicks to generate an onboarding invite token for a new client.
- **HOW.** Utility. Form: client name + invite email + optional presets. Generate → token + copyable link.

---

## Cluster 8 · Money

### `/admin/finance` — Finance dashboard **[P: A editorial, metric variant]**
- **WHAT.** `FinanceDashboardClient` — revenue, spend, profit summary.
- **HOW.** Editorial header: "April so far — $312k revenue, $98k spend, 68% gross margin. Ahead of last month by 14%." Three inline mono numbers. Chart beneath. Whisper footer to invoicing, payroll, cost-tracking.

### `/admin/revenue` — Revenue detail **[P: B workbench, chart-led]**
- **WHAT.** Revenue trend + forecast.
- **HOW.** Full-width chart + forecast ribbon. Below: top-contributor table.

### `/admin/cost-tracking` — Cost tracking **[P: C ledger]**
- **WHAT.** Cost per service (APIs, Vapi, Claude, etc.) over time.
- **HOW.** Trend chart strip + ledger below. Header sentence with delta vs last month.

### `/admin/invoicing` — Invoicing **[P: C ledger]**
- **WHAT.** Invoice list: draft/sent/paid.
- **HOW.** Ledger. Columns: invoice # · client · amount · due · state. Bulk send.

### `/admin/commission-ledger` — Commission ledger **[P: C ledger]**
- **WHAT.** Every commission entry. Dispute/reverse actions.
- **HOW.** Ledger with monospaced amounts. Right-aligned $ column. Reverse/dispute under overflow menu.

### `/admin/commission-proposals` — Commission proposals queue **[P: C ledger]**
- **WHAT.** Auto-generated proposals awaiting approve/adjust/reject.
- **HOW.** **Same card-stack pattern as `/admin/recommendations`** — one at a time, Fraunces statement, accept/adjust/reject. Because these are financial, include an "Inspect math" affordance that opens the calc drawer.

### `/admin/payroll` — Payroll runs **[P: C ledger]**
- **WHAT.** Payroll runs (per period).
- **HOW.** Ledger of runs with state (draft/approved/paid) + projection chip. Primary: "Run payroll."

### `/admin/payroll/[staffProfileId]` — Staff payroll detail **[P: D detail]**
- **WHAT.** One staff member's pay across runs.
- **HOW.** Hero: staff name + role. Line items table. Adjustments visible.

### `/admin/contracts` — Contracts list **[P: C ledger]**
- **WHAT.** Contract templates + sent contracts.
- **HOW.** Two-tab ledger (templates | sent). Sent: state (draft/sent/signed). Resend email action.

### `/admin/profit` *(via api route — likely aggregated into finance)* — profit breakdown **[P: B workbench]**
- Fold into `/admin/finance` unless it exists standalone.

### `/admin/attribution` — Attribution **[P: B workbench]**
- **WHAT.** Source → lead → booking → revenue mapping.
- **HOW.** Sankey + cohort table.

---

## Cluster 9 · Staff + Team

### `/admin/staff` — Staff list **[P: C ledger]**
- **WHAT.** All staff profiles.
- **HOW.** Ledger with role badge · manager · active clients · monthly pay. "+ New staff" primary.

### `/admin/staff/[id]` — Staff profile **[P: D detail]**
- **WHAT.** Staff detail — assignments, pay history, shoots, performance.
- **HOW.** Hero + monogram + role badge. Tabs: Assignments · Pay · Shoots · Performance · Settings.

### `/admin/members` — Agency members **[P: C ledger]**
- **WHAT.** Non-staff agency members (admins, AMs).
- **HOW.** Ledger + invite form inline.

### `/admin/closer-portal` — Closer management **[P: C ledger]**
- **WHAT.** `CloserManagement` — roster of closers, deal room links.
- **HOW.** Ledger with close rate + active deals count. Primary: "Invite closer."

### `/admin/closer-analytics` — Closer analytics **[P: B workbench]**
- **WHAT.** Closer performance charts.
- **HOW.** Workbench. Cohort table + winners/losers strip.

### `/admin/video/editors` — Editor management **[P: C ledger]**
- **WHAT.** `EditorManagement` — editor roster, skill tags, active jobs.
- **HOW.** Ledger + quick-assign from here.

### `/admin/agents` — Agents (AI) console **[P: C ledger, utility-leaning]**
- **WHAT.** AI agent configs (Manus, OpenClaw, Hannah, etc.).
- **HOW.** Ledger of agents with state + last run. Click → detail with config + logs.

---

## Cluster 10 · Video pipeline

### `/admin/video` — Video dashboard **[P: A editorial, pipeline-oriented]**
- **WHAT.** 11KB — video job overview (shoots → scripts → edits → delivery).
- **HOW.** Editorial header: "4 scripts awaiting approval · 2 edits in progress · 1 ready to send." Below, 4 kanban columns of jobs.

### `/admin/video/scripts` — Video scripts list **[P: C ledger]**
- **HOW.** Ledger. Status: draft/approved/editing/delivered.

### `/admin/video/scripts/[id]` — Script detail + approval **[P: D detail]**
- **WHAT.** Script body + revision notes + approval actions + send-to-editor.
- **HOW.** Hero + monogram. Sections: Script · Revisions · Assign editor · Send. Primary: context-dependent (Approve / Send to editor / Send to client).

---

## Cluster 11 · Operations

### `/admin/performance` — Platform performance **[P: B workbench]**
- **WHAT.** System performance metrics + lead chart (moved from overview).
- **HOW.** Full-width chart + sub-metrics table below.

### `/admin/schedule` — Schedule **[P: B workbench, calendar]**
- **WHAT.** Agency-wide schedule of shoots + calls + meetings.
- **HOW.** react-big-calendar with v3 glass + warm-white surface; event chips colored by type.

### `/admin/learning` — Learning / coaching **[P: B workbench]**
- **WHAT.** `LearningClient` (24KB) — learnings captured from calls, coaching notes.
- **HOW.** Left: learnings list (Fraunces one-liners). Center: selected learning detail. Right: evidence.

### `/admin/territories` — Territories **[P: B workbench, map]**
- **WHAT.** Leaflet map + territory list.
- **HOW.** Left: territory list + state (claimed/waitlisted/open). Center: full-height Leaflet map. Claim/waitlist actions.

### `/admin/territories/review` — Territory proposal review **[P: C ledger]**
- **WHAT.** Proposed territory changes awaiting review.
- **HOW.** Ledger + card-per-proposal review drawer.

### `/admin/automations` — n8n automations **[P: C ledger]**
- **WHAT.** List of configured automations + last-run state + toggle.
- **HOW.** Ledger. Row action: toggle / view errors / reconfigure.

### `/admin/manus-chat` — Manus AI chat **[P: B workbench, chat]**
- **WHAT.** `ManusChatClient` (20KB) — chat with Manus agent, see task executions, campaign hierarchy.
- **HOW.** Classic chat pattern. Composer at bottom. Right rail: current task + execution log. Task cards in the chat stream (not just text).

### `/admin/notifications` — Notifications **[P: C ledger]**
- **WHAT.** Admin notification feed.
- **HOW.** Vertical list, grouped by day, read/unread states. Mark-all-read primary. Keep simple.

---

## Cluster 12 · System (utility)

**All Pattern E. Bare grids, mono readouts, no editorial.**

### `/admin/settings` — Agency settings
- Form sections. Profile · Branding · Billing · Integrations · Security.

### `/admin/settings/api-credits` — API credit budgets
- Utility grid. Service · budget · spent · state.

### `/admin/system` — System dashboard
- Uptime · queue depth · last cron runs · DB state. Mono numbers.

### `/admin/system/performance` — System performance
- P95/P99 charts. Utility.

### `/admin/system/errors` — Error log
- Ledger of errors with resolve action. Mono stack traces in detail drawer.

### `/admin/system/backup-restore` — Backup/restore
- Utility. Trigger backup. List of recent backups with restore action (confirm modal).

---

## Mobile notes (admin overall)

- **Bottom tab bar, 5 slots:** Home · Clients · Hannah · Approvals · More.
- **"More"** contains every cluster above as a tidy menu with group labels.
- **Workbench patterns** (Pattern B) collapse to single-pane on mobile with a bottom sheet for side rails.
- **Ledger tables** become card lists on mobile — tap the card for the action sheet, long-press to multi-select.
- **OpenClaw strips** turn into a sticky ribbon at the top of every page with a count badge.
