# Employee Portal · v3 page plan

15 pages under `/employee/*`. The employee portal is for agency staff (content creators, ad buyers, VAs, etc.) — not closers, not admins.

This is the most **utility-posture-dominant** surface. Staff want to clock in, see their tasks, file their pay, move on. Editorial voice is used **sparingly**, only on the home page.

Legend: **P** = Pattern.

---

## Design principle

Think of this as an **operations app for the staff**, not a cockpit. Flat, task-oriented, fast.

Role badge (EMPLOYEE) visible in chrome. Payroll tone must feel trustworthy — money numbers set in Geist Mono, right-aligned, with clear currency.

---

## Pages

### `/employee` — Employee home **[P: A editorial, compressed]**
- **WHAT.** 7.7KB — staff dashboard: today's shoots + tasks + pay summary.
- **HOW.** One-sentence greeting: *"Morning, Alex. You've got one shoot today at 2pm and three uploads due."* Below: today's to-do list (not cards — clean row layout). Sidebar stats strip: pay MTD, shoots completed MTD.
- **NOTES.** Staff don't need chrome — keep sidebar minimal, no client switcher.

### `/employee/ads` — Ads I own **[P: C ledger]**
- **WHAT.** Ads this employee is accountable for (buyer assignments).
- **HOW.** Ledger with performance chips. Filter by client.

### `/employee/budgets` — Budget changes queue **[P: C ledger]**
- **WHAT.** Pending budget changes for their clients.
- **HOW.** Stack of proposal cards (Fraunces sentence + accept/adjust).

### `/employee/calendar` — My calendar **[P: B workbench, calendar]**
- **WHAT.** Full calendar of shoots, tasks, calls.
- **HOW.** react-big-calendar. Google Calendar sync indicator if connected.

### `/employee/details` — Employee details (HR profile) **[P: E utility]**
- **WHAT.** 6KB — employee HR record: legal name, tax info, address, bank.
- **HOW.** Utility. Form sections. Encrypted fields masked with reveal toggle. Save button sticky at bottom on mobile.

### `/employee/invoices` — My invoices **[P: C ledger]**
- **WHAT.** Invoices employee has submitted (contractors) / received (payroll).
- **HOW.** Ledger with mono amounts. State pills. Primary: "Submit invoice."

### `/employee/leads` — Leads I'm assigned **[P: C ledger]**
- **WHAT.** Leads this employee is the owner of.
- **HOW.** Ledger, same shape as portal/leads but scoped.

### `/employee/leads/[leadId]` — Lead detail (employee view) **[P: D detail, compressed]**
- **WHAT.** Stub (1KB). Read-mostly view with call/note actions.
- **HOW.** Pattern D but collapsed: hero + single-page body (no tabs) with Overview + Calls + Notes stacked. Primary: "Log a call" / "Add note".

### `/employee/manus` — Manus chat **[P: B workbench chat]**
- **WHAT.** Stub (794 bytes). Embed of admin Manus chat, scoped to this employee's clients.
- **HOW.** Same chat pattern as /admin/manus-chat.

### `/employee/pay` — My pay **[P: A editorial + ledger]**
- **WHAT.** 6.5KB — employee's pay across periods.
- **HOW.** Editorial header: *"April pay · £3,240 · projected paid April 30."* Below: ledger of line items (commission, base, bonuses). Download payslip action per run.

### `/employee/pitch-deck` — Pitch deck (employee-viewable) **[P: full-bleed]**
- **WHAT.** Stub. Read-only internal pitch deck.
- **HOW.** deck_stage full-bleed. For onboarding / training.

### `/employee/projects` — Projects **[P: C ledger]**
- **WHAT.** 6KB — project list + state (planning/running/delivered).
- **HOW.** Ledger + filter. Card variant works if <20 projects active.

### `/employee/shoots` — Shoots **[P: C ledger, calendar variant]**
- **WHAT.** 5.8KB — shoot schedule + per-shoot brief.
- **HOW.** Calendar+list combo. Click a shoot → detail drawer with brief, address (map thumbnail), call sheet.

### `/employee/stats` — My stats **[P: B workbench, chart]**
- **WHAT.** 2KB — personal performance chart.
- **HOW.** Single chart + headline number. Keep simple.

### `/employee/uploads` — My uploads **[P: C ledger, grid]**
- **WHAT.** 3KB — file uploads (creative assets, raw footage).
- **HOW.** Grid of upload tiles + drag-drop dropzone (full-width above grid).

---

## Mobile notes

- Bottom tabs: **Home · Calendar · Pay · More**.
- Mobile emphasis: calendar + shoots + pay. Those three are the most common employee mobile use cases (field work).
- `/employee/uploads` needs mobile camera/file-system-picker affordances.
