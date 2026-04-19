// HannahTabs — quiet underline tabs, not pill tabs.

const TABS = ['Overview', 'History', 'Assistants', 'Tools', 'Schedule', 'Analytics'];

const HannahTabs = ({ active, onChange }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 28, marginTop: 24, marginBottom: 24,
    borderBottom: `1px solid ${T.hairSoft}`,
  }}>
    {TABS.map(t => {
      const a = active === t;
      return (
        <button key={t} onClick={() => onChange(t)} style={{
          background: 'transparent', border: 'none', padding: '12px 0',
          fontSize: 13, fontWeight: a ? 600 : 500, color: a ? T.ink : T.muted,
          cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '-0.005em',
          borderBottom: a ? `2px solid ${T.blueDeep}` : '2px solid transparent',
          marginBottom: -1, transition: 'color 160ms ease',
        }}>{t}</button>
      );
    })}
    <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted, fontFamily: 'Geist Mono, ui-monospace' }}>
      Vapi · v28.0
    </div>
  </div>
);

window.HannahTabs = HannahTabs;
