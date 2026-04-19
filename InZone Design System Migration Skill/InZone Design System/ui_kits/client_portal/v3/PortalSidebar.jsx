// PortalSidebar — client-scoped, fewer items than admin, no "clients" list.
// Logo is the client's brand (Apex Roofing), not InZone — builds ownership.

const PORTAL_NAV = [
  { id: 'home',      name: 'Home',       icon: 'Home',      active: true },
  { id: 'leads',     name: 'Leads',      icon: 'Users' },
  { id: 'pipeline',  name: 'Pipeline',   icon: 'Handshake' },
  { id: 'bookings',  name: 'Bookings',   icon: 'Calendar' },
  { id: 'calls',     name: 'Calls',      icon: 'Phone' },
  { id: 'creative',  name: 'Creative',   icon: 'Video',    dot: true }, // pending review indicator
  { id: 'reports',   name: 'Reports',    icon: 'Layers' },
  { id: 'team',      name: 'Team',       icon: 'Users' },
  { id: 'billing',   name: 'Billing',    icon: 'Wallet' },
];

const PortalSidebar = ({ active = 'home', onNav, account }) => {
  const [hover, setHover] = React.useState(null);
  return (
    <aside style={{
      width: 220, flexShrink: 0,
      padding: '20px 14px', display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh',
      zIndex: 2,
    }}>
      {/* Client brand — their name, not ours. "Powered by InZone" in small type */}
      <div style={{ padding: '4px 8px 20px' }}>
        <div style={{
          fontFamily: 'Fraunces, Georgia, serif', fontWeight: 500, fontStyle: 'italic',
          fontSize: 19, letterSpacing: '-0.015em', color: T.ink, lineHeight: 1.15,
        }}>{account.name}</div>
        <div style={{ fontSize: 10, color: T.mute2, marginTop: 4, letterSpacing: '0.06em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>Powered by</span>
          <span style={{ fontWeight: 700, background: T.zoneGrad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: 10 }}>InZone</span>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {PORTAL_NAV.map(it => {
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
              <span style={{ color: isActive ? T.blue : T.muted, display: 'flex' }}>
                {React.createElement(Ico[it.icon], { s: 16 })}
              </span>
              <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 500, flex: 1, letterSpacing: '-0.005em' }}>{it.name}</span>
              {it.dot && (
                <span style={{ width: 6, height: 6, borderRadius: 3, background: T.blue, boxShadow: `0 0 6px ${T.blue}` }}/>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }}/>

      <button style={{
        padding: '10px 10px 10px 8px', background: 'rgba(255,255,255,0.72)',
        borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: T.shadowCard, backdropFilter: 'blur(8px)',
        border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 15, background: '#1E3A5F',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 11, fontWeight: 600, flexShrink: 0,
        }}>HN</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: T.ink, lineHeight: 1.15 }}>Hannah Chen</div>
          <div style={{ fontSize: 10.5, color: T.muted, lineHeight: 1.2, marginTop: 1 }}>Owner</div>
        </div>
        <span style={{ color: T.muted, display: 'flex' }}>
          {React.createElement(Ico.Settings, { s: 14 })}
        </span>
      </button>
    </aside>
  );
};

window.PortalSidebar = PortalSidebar;
