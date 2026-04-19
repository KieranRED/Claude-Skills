// LiveCalls — Hannah's active calls, as calm rows (not a dashboard grid).
// Shows the waveform + transcript snippet. Each row feels alive but not loud.

const LIVE = [
  {
    name: 'Jamie Whitfield', phone: '+1 (415) 555-0192', client: 'Acme Roofing',
    duration: '2:14', stage: 'Booking',
    snippet: 'Perfect — I have Thursday 3pm with Marcus. Would morning work better for you?',
    isHannah: true,
  },
  {
    name: 'Sarah Martinez', phone: '+1 (628) 555-0447', client: 'Clearline Solar',
    duration: '0:48', stage: 'Qualifying',
    snippet: 'We\'ve been paying $340 a month and it keeps going up, honestly.',
    isHannah: false,
  },
  {
    name: 'David Kim', phone: '+1 (917) 555-0291', client: 'Acme Roofing',
    duration: '4:02', stage: 'Booking',
    snippet: 'I can do Saturday morning, around 10 would be great.',
    isHannah: false,
  },
];

const LiveCalls = () => (
  <div style={{
    background: T.surface, borderRadius: T.rLg,
    boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
    overflow: 'hidden',
  }}>
    <div style={{
      padding: '18px 24px', borderBottom: `1px solid ${T.hairSoft}`,
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: 4, background: T.bad, boxShadow: `0 0 10px ${T.bad}` }}/>
      <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        Live right now
      </div>
      <div style={{ fontSize: 11.5, color: T.muted, fontStyle: 'italic' }}>3 in progress</div>
      <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted, fontFamily: 'Geist Mono, ui-monospace' }}>
        412 today · 2,114 this week
      </div>
    </div>

    {LIVE.map((c, i) => (
      <div key={i} style={{
        padding: '18px 24px',
        borderBottom: i < LIVE.length - 1 ? `1px solid ${T.hairSoft}` : 'none',
        display: 'grid', gridTemplateColumns: 'auto 1fr auto auto auto', gap: 16, alignItems: 'center',
      }}>
        {/* Tiny live waveform */}
        <MiniWave active/>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 13.5, fontWeight: 600, color: T.ink, letterSpacing: '-0.005em' }}>{c.name}</span>
            <span style={{ fontSize: 11, color: T.muted, fontFamily: 'Geist Mono, ui-monospace' }}>{c.phone}</span>
            <span style={{ fontSize: 11, color: T.muted }}>· {c.client}</span>
          </div>
          <div style={{
            fontSize: 12.5, marginTop: 4,
            color: c.isHannah ? T.blueDeep : T.ink2,
            fontFamily: c.isHannah ? 'Fraunces, Georgia, serif' : 'Geist, system-ui',
            fontStyle: c.isHannah ? 'italic' : 'normal',
            fontWeight: c.isHannah ? 500 : 400,
            lineHeight: 1.4,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            <span style={{ color: T.mute2, marginRight: 6, fontSize: 10.5, fontStyle: 'normal', fontFamily: 'Geist, system-ui', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {c.isHannah ? 'Hannah' : 'Lead'}
            </span>
            "{c.snippet}"
          </div>
        </div>
        <div style={{
          fontSize: 10.5, fontWeight: 600,
          color: c.stage === 'Booking' ? T.good : T.blueDeep,
          background: c.stage === 'Booking' ? T.goodTint : T.blueTint1,
          padding: '4px 9px', borderRadius: 12, letterSpacing: '0.02em',
        }}>{c.stage}</div>
        <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 12, color: T.ink2, width: 44, textAlign: 'right' }}>
          {c.duration}
        </div>
        <button style={{
          padding: '7px 12px', background: 'transparent', color: T.ink2,
          border: `1px solid ${T.hair}`, borderRadius: 8, fontSize: 12, fontWeight: 500,
          fontFamily: 'inherit', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          {React.createElement(Ico.Play, { s: 10 })} Listen
        </button>
      </div>
    ))}
  </div>
);

const MiniWave = ({ active }) => {
  const bars = [0.4, 0.7, 1.0, 0.6, 0.9, 0.5, 0.8, 0.4];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 2, width: 36, height: 20,
      color: active ? T.blue : T.mute2,
    }}>
      {bars.map((b, i) => (
        <div key={i} style={{
          flex: 1, height: `${b * 100}%`, minHeight: 3,
          background: 'currentColor', borderRadius: 1,
          opacity: 0.6 + b * 0.4,
          animation: active ? `hv-pulse 1.4s ease-in-out ${i * 0.1}s infinite` : 'none',
        }}/>
      ))}
      <style>{`
        @keyframes hv-pulse {
          0%, 100% { transform: scaleY(0.55); }
          50% { transform: scaleY(1.15); }
        }
      `}</style>
    </div>
  );
};

window.LiveCalls = LiveCalls;
