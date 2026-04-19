# InZone Admin UI Kit

High-fidelity recreation of the **InZone Admin Dashboard**. Built for the v28.0 light-mode pivot (blue primary on white).

**Desktop-first**, with independent mobile counterparts — every core screen has a `*-desktop.html` and a `*-mobile.html`.

## Files
- `index-desktop.html` — live admin shell: sidebar + topbar + main view, with route switching between Dashboard / Ads / Hannah / Leads.
- `index-mobile.html` — mobile counterpart with bottom tab bar.
- `components/Sidebar.jsx`, `Topbar.jsx`, `StatusPill.jsx`, `MetricCard.jsx`, `DataTable.jsx`, `HannahConsole.jsx`, `OpenClawCard.jsx`, `BottomTabBar.jsx`, `MobileHeader.jsx`
- `screens/Dashboard.jsx`, `AdsManager.jsx`, `Hannah.jsx`, `Leads.jsx`, `CreativeApproval.jsx`

## Coverage
- Dashboard overview with metrics + OpenClaw proposals
- Ads manager with creative approval flow
- Hannah voice-ops console (Overview tab — the default of 6)
- Leads table
- Full mobile navigation via bottom tab bar
