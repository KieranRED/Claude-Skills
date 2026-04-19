# Client Portal · v3 page plan

All 18 pages under `/portal/*`. This is what paying clients see. Much less dense than admin — the client wants confidence, not cockpit.

Legend: **P** = Pattern (A editorial / B workbench / C ledger / D detail / E utility).

---

## Core principle for the client portal

Where the admin feels like a **command centre**, the client portal feels like a **reassuring weekly letter from your agency**. The editorial voice is stronger here, not weaker. Clients don't want to operate the machine — they want to feel it working.

**Every client surface leads with prose.** Even the leads list.

**OpenClaw is co-signed with the agency in the portal** — proposals appear as "Your InZone team · with OpenClaw" so the client never feels it's fully autonomous. Trust move.

---

## Surface homes

### `/portal` — Client overview **[P: A editorial]**
- **WHAT.** 13KB page. Client's weekly summary + KPIs + next steps.
- **HOW.** Signature v3 editorial greeting: *"Good afternoon, Hannah from Apex. Last week we booked 14 demos for you — 3 already closed. Your cost per booking is now $12.80, best this quarter. We're running a new ad for you starting Monday."* Numbers inline, no KPI tile grid. One hero tile: **Next booking today · 3pm · Marcus Leblanc** (ambient card w/ monogram). Whisper footer: Leads · Pipeline · Bookings · Creative · Billing. No chart above the fold.
- **NOTES.** Desktop and mobile use the same layout; client portal is mobile-friendly by nature of being lighter.

### `/portal/activity` — Activity feed **[P: C ledger, timeline]**
- **WHAT.** Timeline of everything that happened for this client (call, booking, creative approved, etc.).
- **HOW.** Reverse-chronological timeline grouped by day. Day headers in Fraunces italic ("Wednesday, April 16"). Each entry is one line + actor + time. Icons from Lucide at 16px. No gradient, no accent bar.

---

## Leads & Pipeline

### `/portal/leads` — Client leads **[P: C ledger]**
- **WHAT.** Leads captured for this client only. Filter + call / qualify actions.
- **HOW.** Header sentence: *"47 leads this month · 12 booked · 3 awaiting your call."* Ledger below. Columns: name · source · score chip · state · last-contact. Row tap opens detail sheet (not navigate).

### `/portal/leads/[leadId]` — Lead detail **[P: D detail]**
- **WHAT.** One lead — contact info, call history, owner, notes.
- **HOW.** Hero + monogram + chips. Tabs: Overview · Calls · Notes. Primary action: "Call now" (if not yet called) or "Mark qualified."

### `/portal/pipeline` — Client pipeline **[P: C ledger kanban]**
- **WHAT.** Currently 117 bytes — stub. Needs build.
- **HOW.** Kanban: Stages (New → Contacted → Qualified → Booked → Won). Drag-drop. Quiet columns, v3 cards. Same card shape as admin pipeline.

### `/portal/bookings` — Bookings **[P: C ledger, calendar variant]**
- **WHAT.** Currently 126 bytes — stub.
- **HOW.** Calendar view (react-big-calendar) + upcoming list on the side. Header sentence: "14 bookings this week — 3 today."

---

## Calls & Creative

### `/portal/calls` — Hannah call log **[P: C ledger]**
- **WHAT.** Currently 123 bytes — stub. Should show Hannah calls made for this client.
- **HOW.** Ledger. Date · lead · duration · outcome pill · play button. Tap → transcript + audio drawer. Use the transcript styling from `/admin/caller`: Hannah speech in Fraunces italic, lead in Geist.

### `/portal/review` — Creative review **[P: C ledger, card variant]**
- **WHAT.** 15KB page — creatives awaiting client approval.
- **HOW.** Card stack (like `/admin/approvals`). One batch at a time. Large creative thumbnails. Approve / Request changes / Note. Keyboard shortcuts.

### `/portal/creative` — Creative library (approved) **[P: C ledger, grid]**
- **WHAT.** Approved creatives archive.
- **HOW.** Grid of tiles with state chips. Filter: format, campaign, date.

### `/portal/scripts` — Video scripts **[P: C ledger]**
- **WHAT.** Stub (125 bytes). Scripts the client needs to approve.
- **HOW.** Ledger of scripts. Status chip. Tap → full-page script w/ approve / request-changes primary.

### `/portal/videos` — Delivered videos **[P: C ledger, grid]**
- **WHAT.** Stub (124 bytes). Delivered edited videos.
- **HOW.** Grid of video thumbnails. Download + share.

---

## Jobs & Operations

### `/portal/jobs` — Jobs calendar **[P: B workbench, calendar]**
- **WHAT.** `JobsCalendar` + `JobDetailSheet` — shoots + tasks scheduled for this client.
- **HOW.** Calendar on the left (75%), day list on the right. Tap an event → right-side detail sheet (don't nav away).

### `/portal/reports` — Reports **[P: C ledger]**
- **WHAT.** `ReportsClient` — generated PDF reports (weekly/monthly).
- **HOW.** Ledger. Period · state · size · download. Primary: "Request report."

---

## Money

### `/portal/billing` — Billing **[P: A editorial, then ledger]**
- **WHAT.** Client's billing — subscription, invoices, payment method.
- **HOW.** Top strip in editorial voice: *"You're on Growth — $4,200/month. Next charge April 28."* Below: invoice ledger + payment method card.

### `/portal/commission` — Commission (client view) **[P: C ledger]**
- **WHAT.** Stub (127 bytes). Client's view of commission they owe on closes.
- **HOW.** Ledger with mono amounts. Only show entries visible to this client.

### `/portal/contacts` — Contacts (client view) **[P: C ledger]**
- **WHAT.** Stub (123 bytes). Mirror of leads but under the "contacts" framing.
- **HOW.** If this is redundant with /leads, fold it in. Otherwise plain ledger.

---

## Team & Settings

### `/portal/team` — Client team **[P: C ledger]**
- **WHAT.** Team roster — own members + pending invites.
- **HOW.** Two-section layout: **Members** card grid + **Pending invites** stacked. Invite form as a card. Edit permissions via `EditPermissionsDialog`. Remove via `ConfirmRemoveDialog` (standard destructive confirm).

### `/portal/settings` — Settings **[P: E utility]**
- **WHAT.** Client settings — profile, password, notifications.
- **HOW.** Utility form stack. No editorial.

---

## Mobile notes (client portal)

- **Bottom tab bar, 4 slots:** Home · Leads · Bookings · More.
- **Activity feed** is the richest mobile surface — make it gorgeous: day-grouped, large type, gentle dividers.
- **Creative review** on mobile is swipeable (swipe right approve, swipe left request-changes) — the one place we introduce a swipe gesture, because it suits the decision shape.
- **Calendars** (jobs, bookings) are compact agenda lists on mobile, not grids.
