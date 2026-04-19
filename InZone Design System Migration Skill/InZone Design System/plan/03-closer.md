# Closer Portal · v3 page plan

Pages under `/closer/*`. This portal is for closers — people who close deals by presenting decks and handling negotiations.

Fewer pages, but each is high-stakes. The closer is live on a call or about to be. Portal should feel **focused**, not cluttered.

Legend: **P** = Pattern.

---

## The closer mindset

A closer opens this portal in one of two modes:
1. **Pre-call prep** — reviewing today's lead, deck, pricing.
2. **Live call** — running the deck + negotiating. Zero tolerance for UI noise.

v3 editorial voice is **quieter here** than client portal. Efficiency over warmth. Fraunces italic used only for headlines; body is all Geist.

---

## Pages

### `/closer` — Closer home **[P: A editorial, compressed]**
- **WHAT.** Closer's day overview (lead count for today, upcoming calls, stats).
- **HOW.** One-sentence editorial header: *"3 calls today. First at 11:30 with Marcus at Apex."* Below: today's call list as simple rows — time, lead name, deck version, join-button. Stats strip at bottom (close rate, revenue this month) in mono.
- **NOTES.** Current `page.tsx` is 208 bytes. Build out to the above.

### `/closer/leads` — Leads assigned to me **[P: C ledger]**
- **WHAT.** 269 bytes — stub. Closer's lead queue.
- **HOW.** Ledger: lead · stage · scheduled-at · deck version · notes-count. Header sentence with today's count + won-this-week count.

### `/closer/leads/[leadId]` — Lead detail (closer view) **[P: D detail]**
- **WHAT.** 342 bytes — stub. The lead + deck shortcuts + objection notes.
- **HOW.** Hero with lead name + chips (industry · score · scheduled time). Tabs: **Prep** (client research + ICP + pitch notes) · **Deck** (deck version picker) · **Objections** (common objections for this industry) · **Close** (final actions). Primary action: "Enter deal room →".

### `/closer/leads/[leadId]/deck/[version]` — Deck viewer **[P: full-bleed presentation]**
- **WHAT.** Read-only deck in presentation mode.
- **HOW.** Full-bleed `deck_stage`. Chrome is minimal: back button + version + exit presentation. No sidebar during presentation.

### `/closer/leads/[leadId]/deck/[version]/control` — Deck control (follower mode) **[P: full-bleed, operator view]**
- **WHAT.** Closer's control surface while the lead views the deck on a shared screen.
- **HOW.** Split screen. Left 50%: current slide preview + next-slide peek. Right 50%: **closer's notes** (Fraunces italic) + objection handling tips for this slide + pricing calculator + "Advance slide" buttons. Right side is the closer's secret weapon — invisible to the lead.
- **NOTES.** Must stay responsive to keyboard (← → Space) even when notes panel has focus.

### `/closer/set-password` — Set password **[P: E auth]**
- **WHAT.** First-time password setup.
- **HOW.** Centered card. InZone logo. Minimal form. (Matches other auth pages.)

---

## Deal rooms (public-facing / token-gated)

### `/deal/[token]` — Deal room **[P: A editorial, public]**
- **WHAT.** 10KB page — the public-facing deal room the closer sends to leads. Contains: decisions required, deck(s), pricing, contract, recordings.
- **HOW.** Feels less like a dashboard, more like a **proposal microsite**. Serif headline: *"For Marcus, from Kieran at InZone."* Below: one large "Start here" card (Review decisions · Watch recap · Sign). Sections stack: Decisions · Recap · Pricing · Contract · Notes. Warm white, no sidebar, single column, max width 720px. Mobile-first.
- **NOTES.** This is the only closer-adjacent surface that's truly mobile-first — leads open it on phones. Borrow landing-page rules.

---

## Mobile notes

- Closer uses a laptop during calls; mobile is for **between calls** (checking next lead, reading objections).
- Mobile: bottom tabs **Leads · Today · Deals · More**.
- Deck viewer + control surface are **desktop-only** — deliberately gate these to ≥1024px with a friendly "Use a larger screen to present" message.
