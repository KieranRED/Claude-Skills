---
name: inzone-design
description: Use this skill to generate well-branded interfaces and assets for InZone (InZone Business OS), a performance-marketing agency operations hub. Contains essential design guidelines, colors, type, fonts, brand assets, and UI kit components for the admin dashboard, client portal, and Hannah voice-ops console. Use for production UI, throwaway prototypes, mocks, slides, and marketing assets.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out of `assets/` and create static HTML files for the user to view, loading `colors_and_type.css` for typography and color tokens.

If working on production code (Next.js 16 / Tailwind v4 / shadcn/ui stack), read the tokens in `colors_and_type.css` and port them into the project's Tailwind `@theme` layer — the system is light-mode-first on white with blue primary (`#288BC5`) and the signature InZone blue gradient (`linear-gradient(180deg, #46BBD8, #288BC5, #146AB9)`) used sparingly for the logo's "Zone" wordmark, hero metrics, and key CTAs.

Key references:
- `colors_and_type.css` — all CSS variables (colors, type scale, semantic tokens)
- `assets/` — logos (PNG), monogram, favicon, waveform, dot-grid texture
- `ui_kits/admin/` — desktop + mobile admin dashboard (sidebar, topbar, metric cards, tables, OpenClaw proposal cards)
- `ui_kits/client_portal/` — client-facing portal (narrower sidebar, badge-forward nav)
- `ui_kits/hannah_console/` — 6-tab voice-ops console for the AI appointment setter
- `preview/` — individual token + component cards (color scales, type specimens, buttons, pills, metric cards, tables)

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask clarifying questions (which surface? desktop, mobile, or both? which user role?), and act as an expert designer who outputs HTML artifacts or production code depending on the need. Always preserve the dual-platform constraint: admin surfaces need first-class desktop (≥1024px) AND mobile (<768px) designs, not mobile-first-responsive. Landing pages stay mobile-first.
