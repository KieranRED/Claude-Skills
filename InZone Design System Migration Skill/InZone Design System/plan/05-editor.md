# Editor Portal · v3 page plan

2 pages under `/editor/*`. Smallest surface — editors edit video jobs.

Legend: **P** = Pattern.

---

## Design principle

This is a **single-workflow portal**. The editor logs in, sees their queue, opens a job, downloads sources, uploads the final cut, marks it delivered. That's the entire product.

Pure utility. **No editorial voice.** The surface should feel like a specialist tool — calm, no cognitive load.

Dark mode would be a nice future addition for editors working with color grading, but v3 stays light-mode for consistency.

---

## Pages

### `/editor` — Editor queue **[P: C ledger, job queue]**
- **WHAT.** 6.3KB — list of assigned jobs with state (assigned/in-progress/submitted/approved).
- **HOW.** Clean ledger. Header sentence: *"2 jobs in progress. Solar Bay V2 due tomorrow."* Columns: job · client · deadline · state · priority. Row tap opens the job detail page.

### `/editor/jobs/[id]` — Job detail **[P: D detail, specialized]**
- **WHAT.** 14.9KB (+ `EditorFinalUploader` 8.8KB) — full job workspace. Brief, script, source downloads, revision notes, final uploader.
- **HOW.** Hero: job name + client + deadline chip. Three stacked sections:
  1. **Brief** (Fraunces italic lede) — what the client asked for.
  2. **Sources & Script** — tabs: Script (read-only) · Raw footage (download list) · B-roll · Reference.
  3. **Submit** — upload final cut (dropzone) + state toggle (Submit for review).
- **NOTES.** Use `EditorFinalUploader` component as-is. Ensure dropzone is generous (~200px tall). Upload progress via mono percentage.

---

## Mobile notes

- Editors work on desktop only. Mobile view should be a courteous stub: *"Editor tools need a larger screen. Open this on your laptop to continue."* + link to queue as read-only.
