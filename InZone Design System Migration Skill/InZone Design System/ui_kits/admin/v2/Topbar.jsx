// Topbar — command-k search bar, date range, notifications, client switcher
const Topbar = () => (
  <header style={{
    height: 58, borderBottom: `1px solid ${C.border}`, background: C.surface,
    display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px',
    position: 'sticky', top: 0, zIndex: 10,
  }}>
    <div>
      <div style={{ fontSize: 11, color: C.muted, lineHeight: 1 }}>Sunday, 19 April 2026</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: C.text, lineHeight: 1.2, marginTop: 3, letterSpacing: '-0.01em' }}>Dashboard</div>
    </div>

    <div style={{ flex: 1, maxWidth: 520, marginLeft: 28, position: 'relative' }}>
      <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: C.mute2 }}><I.Search s={14}/></span>
      <input placeholder="Search clients, leads, campaigns, calls…"
        style={{
          width: '100%', height: 36, background: C.bg, border: `1px solid ${C.borderSoft}`,
          borderRadius: 9, padding: '0 12px 0 34px', fontSize: 12.5, color: C.text,
          outline: 'none', fontFamily: 'inherit',
        }}/>
      <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 3 }}>
        <kbd style={{ fontSize: 10, fontWeight: 600, color: C.muted, background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 4, padding: '2px 5px', fontFamily: 'Geist Mono, ui-monospace' }}>⌘</kbd>
        <kbd style={{ fontSize: 10, fontWeight: 600, color: C.muted, background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 4, padding: '2px 5px', fontFamily: 'Geist Mono, ui-monospace' }}>K</kbd>
      </span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
      {/* Date range pill */}
      <div style={{ display: 'flex', alignItems: 'center', background: C.bg, border: `1px solid ${C.borderSoft}`, borderRadius: 8, padding: 2, fontSize: 11.5, fontWeight: 500 }}>
        {['7d','30d','90d','YTD','Custom'].map((s,i) => (
          <button key={s} style={{
            padding: '5px 10px', borderRadius: 6, border: 'none',
            background: i===1 ? C.surface : 'transparent',
            color: i===1 ? C.text : C.muted, fontFamily: 'inherit', cursor: 'pointer',
            boxShadow: i===1 ? '0 1px 2px rgba(11,16,32,0.06)' : 'none',
            fontWeight: i===1 ? 600 : 500,
          }}>{s}</button>
        ))}
      </div>

      {/* Client switcher */}
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px 6px 6px',
        background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 8,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ width: 22, height: 22, borderRadius: 5, background: '#F5E6D3', color: '#7A4A1B', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AP</div>
        <span style={{ fontSize: 12, fontWeight: 600, color: C.text }}>All clients</span>
        <span style={{ color: C.muted, display: 'flex' }}><I.ChevDown s={12}/></span>
      </button>

      <button style={{ width: 34, height: 34, borderRadius: 8, background: 'transparent', border: `1px solid ${C.borderSoft}`, color: C.text2, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <I.Bell s={15}/>
        <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: 4, background: C.danger, border: `2px solid ${C.surface}` }}/>
      </button>

      <button style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px',
        background: C.text, border: 'none', borderRadius: 8, color: '#fff',
        fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <I.Plus s={13}/> New
      </button>
    </div>
  </header>
);

window.Topbar = Topbar;
