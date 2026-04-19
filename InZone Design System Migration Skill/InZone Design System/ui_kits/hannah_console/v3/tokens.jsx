// InZone Admin v3 — bright, cinematic, AI-first
// Vibe: Raycast brightness + Fey depth. OpenClaw is the protagonist.
// Fewer things. Soft layered blues. Generous breathing room.

const T = {
  // Layered backgrounds — the page itself has atmosphere
  bgBase: '#F2F6FB',     // very pale blue-white
  bgTint: '#EAF3FC',     // slightly deeper zone
  bgWarm: '#FBFAF7',     // warm paper accent (used sparingly)

  // Surfaces that float
  surface: '#FFFFFF',
  surfaceGlass: 'rgba(255,255,255,0.72)',

  // Borders are whisper-thin
  hair: '#E8ECF2',
  hairSoft: '#EEF1F6',

  // Text
  ink: '#0C1222',
  ink2: '#3A4258',
  muted: '#6B7388',
  mute2: '#96A0B4',
  whisper: '#C6CEDB',

  // Brand blues — bright and layered
  blue: '#2B8FD1',
  blueBright: '#46BBD8',
  blueDeep: '#0F6FBD',
  blueInk: '#0A4F8A',
  blueTint1: '#E8F3FB',
  blueTint2: '#D5EAF9',
  blueTint3: '#BBD9F2',

  // The signature gradient — used for hero shapes and OpenClaw moments
  zoneGrad: 'linear-gradient(135deg, #46BBD8 0%, #2B8FD1 50%, #0F6FBD 100%)',
  zoneGradSoft: 'linear-gradient(135deg, rgba(70,187,216,0.14), rgba(15,111,189,0.18))',
  glow: 'radial-gradient(800px 400px at 20% -10%, rgba(70,187,216,0.22), transparent 60%), radial-gradient(600px 500px at 100% 0%, rgba(15,111,189,0.18), transparent 55%)',

  // Semantic — muted, editorial
  good: '#17A674',
  goodTint: '#E3F6ED',
  warn: '#D28B1F',
  warnTint: '#FBF1DE',
  bad: '#D14A52',
  badTint: '#FBE7E9',

  // Shadows — this is what makes things float
  shadowCard: '0 1px 2px rgba(15,35,65,0.04), 0 4px 16px rgba(15,35,65,0.05)',
  shadowFloat: '0 2px 4px rgba(15,35,65,0.05), 0 12px 40px rgba(15,35,65,0.08)',
  shadowHero: '0 2px 6px rgba(15,111,189,0.08), 0 24px 60px rgba(15,111,189,0.18), 0 40px 120px rgba(15,111,189,0.12)',
  shadowInset: 'inset 0 1px 0 rgba(255,255,255,0.9)',

  // Radii — mixed, architectural
  rSm: 8,
  rMd: 14,
  rLg: 20,
  rXl: 28,
};

// Icons — same stroke family, thinner (1.4) for more elegance
const mkIcon = (paths, sw = 1.5) => (p) => (
  <svg viewBox="0 0 24 24" width={p.s || 16} height={p.s || 16} fill="none"
    stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {paths}
  </svg>
);

const Ico = {
  Sparkle: mkIcon(<><path d="M12 3l1.8 4.4L18 9l-4.2 1.6L12 15l-1.8-4.4L6 9l4.2-1.6z"/><path d="M19 14l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z"/></>),
  Waveform: mkIcon(<><path d="M4 12v0M8 8v8M12 4v16M16 8v8M20 12v0"/></>, 2),
  Phone: mkIcon(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 12.8 12.8 0 0 0 2.8.7 2 2 0 0 1 1.7 2z"/>),
  Arrow: mkIcon(<><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>),
  Check: mkIcon(<polyline points="20 6 9 17 4 12"/>, 2),
  X: mkIcon(<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>),
  Bell: mkIcon(<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></>),
  Search: mkIcon(<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.6" y2="16.6"/></>),
  Home: mkIcon(<><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>),
  Users: mkIcon(<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></>),
  Megaphone: mkIcon(<><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></>),
  Brain: mkIcon(<><path d="M9.5 2a3 3 0 0 0-3 3v0a3 3 0 0 0-3 3v0a3 3 0 0 0 0 6v0a3 3 0 0 0 3 3v0a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3v0a3 3 0 0 0 3-3v0a3 3 0 0 0 0-6v0a3 3 0 0 0-3-3v0a3 3 0 0 0-3-3z"/></>),
  Video: mkIcon(<><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></>),
  Wallet: mkIcon(<><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></>),
  Settings: mkIcon(<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>),
  Play: mkIcon(<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>, 0),
  Pause: mkIcon(<><line x1="9" y1="4" x2="9" y2="20"/><line x1="15" y1="4" x2="15" y2="20"/></>, 2),
  Plus: mkIcon(<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>),
  Dot: (p) => <span style={{ width: p.s || 6, height: p.s || 6, borderRadius: 999, background: 'currentColor', display: 'inline-block' }}/>,
  ArrowUp: mkIcon(<><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></>, 2),
  ArrowDown: mkIcon(<><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>, 2),
  Quote: mkIcon(<><path d="M3 7h4v6H3zM7 13c0 2-1 4-4 4"/><path d="M13 7h4v6h-4zM17 13c0 2-1 4-4 4"/></>),
  Calendar: mkIcon(<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>),
  Layers: mkIcon(<><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>),
  Send: mkIcon(<><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" fillOpacity="0.1"/></>),
  Handshake: mkIcon(<><path d="M11 17l2 2a2.83 2.83 0 0 0 4-4l-3-3"/><path d="M7 14l-3-3a2.83 2.83 0 0 1 4-4l2 2"/></>),
  Map: mkIcon(<><path d="M1 6v15l7-3 8 3 7-3V3l-7 3-8-3-7 3z"/><path d="M8 3v15M16 6v15"/></>),
};

// Grain SVG — used as CSS background
const grainSVG = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.06  0 0 0 0 0.1  0 0 0 0 0.2  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

Object.assign(window, { T, Ico, grainSVG });
