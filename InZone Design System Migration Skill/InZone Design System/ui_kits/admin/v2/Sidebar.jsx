// Sidebar — grouped nav matching real source: OVERVIEW / CLIENTS / MARKETING /
// INTELLIGENCE / CONTENT & SALES / OPERATIONS / SYSTEM
// Design move: tiny section labels, pill-shaped active with left indicator,
// count badges pulled from live data.

const NAV = [
  { label: 'Overview', items: [
    { id: 'dashboard', name: 'Dashboard', icon: 'Dashboard', active: true },
    { id: 'alerts', name: 'Alerts', icon: 'Bell', badge: 4 },
  ]},
  { label: 'Clients', items: [
    { id: 'clients', name: 'Clients', icon: 'Users' },
    { id: 'leads', name: 'Leads', icon: 'UserCheck', badge: 127 },
    { id: 'pipeline', name: 'Pipeline', icon: 'Kanban' },
    { id: 'territories', name: 'Territories', icon: 'Map' },
  ]},
  { label: 'Marketing', items: [
    { id: 'ads', name: 'Ads Manager', icon: 'Megaphone' },
    { id: 'creative', name: 'Creative', icon: 'Video', badge: 8 },
    { id: 'landing', name: 'Landing Pages', icon: 'Globe' },
    { id: 'campaigns', name: 'Campaigns', icon: 'Target' },
  ]},
  { label: 'Intelligence', items: [
    { id: 'intel', name: 'Intelligence', icon: 'Layers' },
    { id: 'hannah', name: 'Hannah', icon: 'Phone', dot: true },
    { id: 'analytics', name: 'Analytics', icon: 'Trend' },
    { id: 'openclaw', name: 'OpenClaw', icon: 'Sparkles', badge: 3, accent: true },
  ]},
  { label: 'Content & Sales', items: [
    { id: 'pitch', name: 'Pitch Decks', icon: 'Send' },
    { id: 'dealrooms', name: 'Deal Rooms', icon: 'Handshake' },
    { id: 'jobs', name: 'Video Jobs', icon: 'File', badge: 12 },
  ]},
  { label: 'Operations', items: [
    { id: 'staff', name: 'Staff', icon: 'Users2' },
    { id: 'payroll', name: 'Payroll', icon: 'Banknote' },
    { id: 'commission', name: 'Commission', icon: 'Receipt' },
    { id: 'automations', name: 'Automations', icon: 'Workflow' },
    { id: 'agents', name: 'Agents', icon: 'Bot' },
  ]},
  { label: 'System', items: [
    { id: 'settings', name: 'Settings', icon: 'Settings' },
    { id: 'docs', name: 'Docs', icon: 'Book' },
  ]},
];

const Sidebar = ({ active = 'dashboard', onNav }) => {
  const [hover, setHover] = React.useState(null);
  return (
    <aside style={{
      width: 248, flexShrink: 0, borderRight: `1px solid ${C.border}`,
      background: C.surface, display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'sticky', top: 0,
    }}>
      {/* Brand */}
      <div style={{ padding: '18px 18px 14px', borderBottom: `1px solid ${C.borderSoft}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'Geist, system-ui', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', color: C.text }}>In</span>
          <span style={{ fontFamily: 'Geist, system-ui', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', background: C.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Zone</span>
        </div>
        <span style={{ fontSize: 9.5, fontWeight: 600, color: C.muted, background: C.bg, padding: '3px 6px', borderRadius: 4, letterSpacing: '0.04em', marginLeft: 'auto' }}>v28.0</span>
      </div>

      {/* Workspace selector */}
      <button style={{
        margin: '12px 14px 8px', padding: '9px 10px', background: C.bg,
        border: `1px solid ${C.borderSoft}`, borderRadius: 10, display: 'flex',
        alignItems: 'center', gap: 9, cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: C.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 700 }}>IZ</div>
        <div style={{ flex: 1, textAlign: 'left', minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text, lineHeight: 1.2 }}>InZone HQ</div>
          <div style={{ fontSize: 10.5, color: C.muted, lineHeight: 1.2 }}>Super Admin · 14 clients</div>
        </div>
        <span style={{ color: C.muted }}><I.ChevUpDown s={12}/></span>
      </button>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '6px 8px 10px' }}>
        {NAV.map(group => (
          <div key={group.label} style={{ marginTop: 10, marginBottom: 2 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.mute2, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '6px 10px 4px' }}>{group.label}</div>
            {group.items.map(it => {
              const isActive = it.id === active;
              const isHover = hover === it.id;
              const color = it.accent ? C.blue : (isActive ? C.text : C.text2);
              return (
                <button key={it.id}
                  onClick={() => onNav?.(it.id)}
                  onMouseEnter={() => setHover(it.id)}
                  onMouseLeave={() => setHover(null)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '7px 10px', borderRadius: 8, background: isActive ? C.blueSoft : (isHover ? C.rowHover : 'transparent'),
                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    color, textAlign: 'left', position: 'relative',
                    transition: 'background 120ms ease',
                  }}>
                  {isActive && <span style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, background: C.blue, borderRadius: 2 }}/>}
                  <span style={{ color: isActive ? C.blue : (it.accent ? C.blue : C.muted), display: 'flex' }}>{React.createElement(I[it.icon], { s: 15 })}</span>
                  <span style={{ fontSize: 12.5, fontWeight: isActive ? 600 : 500, flex: 1 }}>{it.name}</span>
                  {it.dot && <span style={{ width: 6, height: 6, borderRadius: 3, background: C.success, boxShadow: `0 0 0 3px ${C.successSoft}` }}/>}
                  {it.badge && (
                    <span style={{ fontSize: 10, fontWeight: 600, color: it.accent ? C.blue : C.muted, background: it.accent ? C.blueSoft2 : C.bg, padding: '1px 6px', borderRadius: 10, minWidth: 18, textAlign: 'center' }}>{it.badge}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div style={{ borderTop: `1px solid ${C.borderSoft}`, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 15, background: C.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 600 }}>KR</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, lineHeight: 1.2 }}>Kieran Red</div>
          <div style={{ fontSize: 10.5, color: C.muted, lineHeight: 1.2, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 5, height: 5, borderRadius: 3, background: C.violet }}/>
            SUPER_ADMIN
          </div>
        </div>
        <button style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', padding: 6, display: 'flex', borderRadius: 6 }}><I.Logout s={14}/></button>
      </div>
    </aside>
  );
};

window.Sidebar = Sidebar;
