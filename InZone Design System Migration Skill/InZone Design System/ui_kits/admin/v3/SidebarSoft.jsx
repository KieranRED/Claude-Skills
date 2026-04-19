// SidebarSoft — floating glass panel, not a full-height wall.
// Fewer visible items. No count badges. No group labels until hovered.
// This is furniture, not the main event.

const NAV_FLAT = [
  { id: 'home',      name: 'Home',          icon: 'Home',      active: true },
  { id: 'openclaw',  name: 'OpenClaw',      icon: 'Sparkle',   accent: true, active: false },
  { id: 'hannah',    name: 'Hannah',        icon: 'Phone',     live: true },
  { id: 'clients',   name: 'Clients',       icon: 'Users' },
  { id: 'ads',       name: 'Ads',           icon: 'Megaphone' },
  { id: 'creative',  name: 'Creative',      icon: 'Video' },
  { id: 'intel',     name: 'Intelligence',  icon: 'Brain' },
  { id: 'pipeline',  name: 'Pipeline',      icon: 'Handshake' },
  { id: 'money',     name: 'Commission',    icon: 'Wallet' },
];

const SidebarSoft = ({ active = 'home', onNav }) => {
  const [hover, setHover] = React.useState(null);
  return (
    <aside style={{
      width: 220, flexShrink: 0,
      padding: '20px 14px', display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh',
      zIndex: 2,
    }}>
      {/* Brand */}
      <div style={{ padding: '4px 8px 20px', display: 'flex', alignItems: 'baseline', gap: 2 }}>
        <span style={{ fontFamily: 'Geist, system-ui', fontWeight: 700, fontSize: 22, letterSpacing: '-0.03em', color: T.ink }}>In</span>
        <span style={{ fontFamily: 'Geist, system-ui', fontWeight: 700, fontSize: 22, letterSpacing: '-0.03em', background: T.zoneGrad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Zone</span>
      </div>

      {/* Nav — flat, single list, no groups, no badges */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_FLAT.map(it => {
          const isActive = it.id === active;
          const isHover = hover === it.id;
          return (
            <button key={it.id}
              onClick={() => onNav?.(it.id)}
              onMouseEnter={() => setHover(it.id)}
              onMouseLeave={() => setHover(null)}
              style={{
                display: 'flex', alignItems: 'center', gap: 11,
                padding: '9px 10px', borderRadius: 10,
                background: isActive ? 'rgba(255,255,255,0.9)' : (isHover ? 'rgba(255,255,255,0.55)' : 'transparent'),
                boxShadow: isActive ? T.shadowCard : 'none',
                border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                color: isActive ? T.ink : T.ink2, textAlign: 'left',
                transition: 'all 160ms ease',
              }}>
              <span style={{
                color: it.accent ? T.blueDeep : (isActive ? T.blue : T.muted),
                display: 'flex',
              }}>
                {React.createElement(Ico[it.icon], { s: 16 })}
              </span>
              <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 500, flex: 1, letterSpacing: '-0.005em' }}>{it.name}</span>
              {it.live && (
                <span style={{
                  width: 7, height: 7, borderRadius: 4, background: T.good,
                  boxShadow: `0 0 8px ${T.good}`,
                }}/>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }}/>

      {/* User card — simple, soft */}
      <div style={{
        padding: '10px 10px 10px 8px', background: 'rgba(255,255,255,0.72)',
        borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: T.shadowCard,
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 15, background: T.zoneGrad,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 11, fontWeight: 600, flexShrink: 0,
        }}>KR</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: T.ink, lineHeight: 1.15 }}>Kieran</div>
          <div style={{ fontSize: 10.5, color: T.muted, lineHeight: 1.2, marginTop: 1 }}>InZone HQ</div>
        </div>
        <button style={{ background: 'transparent', border: 'none', color: T.muted, cursor: 'pointer', padding: 4, display: 'flex' }}>
          {React.createElement(Ico.Settings, { s: 14 })}
        </button>
      </div>
    </aside>
  );
};

window.SidebarSoft = SidebarSoft;
