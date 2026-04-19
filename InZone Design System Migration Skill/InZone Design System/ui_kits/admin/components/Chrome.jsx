// Sidebar + Topbar (Desktop)
const { useState: useStateS } = React;

const SidebarItem = ({ icon: I, label, active, badge, onClick }) => (
  <div onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '8px 12px', margin: '1px 8px', borderRadius: 6,
    fontSize: 13, fontWeight: active ? 500 : 400,
    color: active ? '#288BC5' : '#374151',
    background: active ? '#EFF8FD' : 'transparent',
    cursor: 'pointer', userSelect: 'none',
    transition: 'all 150ms',
  }}>
    <I size={16} color={active ? '#288BC5' : '#6B7280'}/>
    <span style={{ flex: 1 }}>{label}</span>
    {badge != null && (
      <span style={{
        fontSize: 10, fontWeight: 600,
        padding: '1px 6px', borderRadius: 999,
        background: active ? '#288BC5' : '#E5E7EB',
        color: active ? '#fff' : '#6B7280',
        fontVariantNumeric: 'tabular-nums',
      }}>{badge}</span>
    )}
  </div>
);

const SidebarSection = ({ label, children }) => (
  <div style={{ marginTop: 16 }}>
    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
                   textTransform: 'uppercase', color: '#9CA3AF',
                   padding: '0 20px 6px' }}>{label}</div>
    {children}
  </div>
);

const Sidebar = ({ route, setRoute }) => (
  <aside style={{
    width: 240, flexShrink: 0, background: '#fff',
    borderRight: '1px solid #E5E7EB', height: '100vh',
    display: 'flex', flexDirection: 'column',
    position: 'sticky', top: 0,
  }}>
    {/* Logo */}
    <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB',
                   display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
        <span style={{ color: '#0A0A0A' }}>In</span>
        <span style={{
          background: 'linear-gradient(180deg,#46BBD8,#288BC5,#146AB9)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>Zone</span>
      </span>
    </div>

    {/* Client switcher */}
    <div style={{ padding: '10px 12px', borderBottom: '1px solid #E5E7EB' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '6px 10px', border: '1px solid #E5E7EB', borderRadius: 6,
        fontSize: 12, cursor: 'pointer',
      }}>
        <div style={{ width: 20, height: 20, borderRadius: 4, background: '#288BC5',
                       color: '#fff', fontSize: 10, fontWeight: 600,
                       display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AC</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 500 }}>Acme Roofing</div>
          <div style={{ fontSize: 10, color: '#6B7280' }}>12 clients</div>
        </div>
        <Icons.ChevronDown size={14} color="#6B7280"/>
      </div>
    </div>

    <nav style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
      <SidebarSection label="OVERVIEW">
        <SidebarItem icon={Icons.Dashboard} label="Dashboard" active={route === 'dashboard'} onClick={() => setRoute('dashboard')}/>
      </SidebarSection>
      <SidebarSection label="ACQUISITION">
        <SidebarItem icon={Icons.Megaphone} label="Ads manager" active={route === 'ads'} onClick={() => setRoute('ads')}/>
        <SidebarItem icon={Icons.Mic} label="Hannah" badge={3} active={route === 'hannah'} onClick={() => setRoute('hannah')}/>
        <SidebarItem icon={Icons.Users} label="Leads" badge={47} active={route === 'leads'} onClick={() => setRoute('leads')}/>
        <SidebarItem icon={Icons.Calendar} label="Bookings"/>
      </SidebarSection>
      <SidebarSection label="OPERATIONS">
        <SidebarItem icon={Icons.Users} label="Staff & payroll"/>
        <SidebarItem icon={Icons.DollarSign} label="Commission"/>
        <SidebarItem icon={Icons.MapPin} label="Territories"/>
      </SidebarSection>
      <SidebarSection label="INTELLIGENCE">
        <SidebarItem icon={Icons.Sparkles} label="OpenClaw" badge="AI"/>
        <SidebarItem icon={Icons.TrendingUp} label="Intelligence"/>
      </SidebarSection>
    </nav>

    <div style={{ padding: 10, borderTop: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#7C3AED',
                     color: '#fff', fontSize: 11, fontWeight: 600,
                     display: 'flex', alignItems: 'center', justifyContent: 'center' }}>KR</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 500 }}>Kieran R.</div>
        <div style={{ fontSize: 10, color: '#6B7280' }}>Super admin</div>
      </div>
      <Icons.Settings size={14} color="#6B7280"/>
    </div>
  </aside>
);

const Topbar = ({ title, crumbs = [] }) => (
  <header style={{
    height: 56, background: '#fff', borderBottom: '1px solid #E5E7EB',
    display: 'flex', alignItems: 'center',
    padding: '0 24px', position: 'sticky', top: 0, zIndex: 10, gap: 16,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
      {crumbs.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 && <Icons.ChevronRight size={12} color="#9CA3AF"/>}
          <span style={{ color: i === crumbs.length - 1 ? '#0A0A0A' : '#6B7280',
                          fontWeight: i === crumbs.length - 1 ? 500 : 400 }}>{c}</span>
        </React.Fragment>
      ))}
    </div>
    <div style={{ flex: 1, maxWidth: 420, margin: '0 auto', position: 'relative' }}>
      <Icons.Search size={14} color="#6B7280"
        style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}/>
      <input placeholder="Search clients, leads, campaigns…"
        style={{
          width: '100%', height: 32, paddingLeft: 32, paddingRight: 10,
          fontSize: 13, fontFamily: 'inherit',
          border: '1px solid #E5E7EB', borderRadius: 6, background: '#FAFAFA',
          outline: 'none', boxSizing: 'border-box',
        }}/>
    </div>
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm" variant="secondary" icon={Icons.Sparkles}>Ask OpenClaw</Button>
      <div style={{ width: 1, height: 20, background: '#E5E7EB' }}/>
      <div style={{ position: 'relative', cursor: 'pointer' }}>
        <Icons.Bell size={18} color="#6B7280"/>
        <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8,
                       borderRadius: '50%', background: '#EF4444', border: '2px solid #fff' }}/>
      </div>
    </div>
  </header>
);

Object.assign(window, { Sidebar, Topbar });
