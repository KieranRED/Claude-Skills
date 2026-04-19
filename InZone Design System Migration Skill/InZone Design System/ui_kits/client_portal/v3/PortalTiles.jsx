// PortalTiles — two tiles for the client portal home.
// (1) TodaysBookings — the operational card the client cares about most
// (2) RecentLeads — activity timeline, prose-style

const TODAYS = [
  { time: '3:00pm', name: 'Marcus Leblanc',   org: 'Maple Ridge Dental',   source: 'Google',   stage: 'Qualified', hot: true },
  { time: '4:30pm', name: 'Priya Shah',       org: 'Sunnybrook Plaza',     source: 'Meta',     stage: 'New' },
  { time: '5:15pm', name: 'Daniel Okafor',    org: 'Okafor Roofing',       source: 'Referral', stage: 'Booked' },
];

const TodaysBookings = () => (
  <div style={{
    background: T.surface, borderRadius: T.rLg, padding: '28px 30px',
    boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
    position: 'relative', overflow: 'hidden',
    minHeight: 320, display: 'flex', flexDirection: 'column',
  }}>
    <div aria-hidden style={{
      position: 'absolute', top: -60, right: -60, width: 220, height: 220,
      background: 'radial-gradient(closest-side, rgba(70,187,216,0.18), transparent 70%)',
      pointerEvents: 'none',
    }}/>

    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, position: 'relative' }}>
      <span style={{ color: T.blueDeep, display: 'flex' }}>{React.createElement(Ico.Calendar, { s: 15 })}</span>
      <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        Today · 3 bookings
      </div>
      <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted, fontStyle: 'italic' }}>Sunday, April 19</div>
    </div>

    <div style={{
      fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400, fontStyle: 'italic',
      fontSize: 26, color: T.ink, letterSpacing: '-0.02em', lineHeight: 1.25,
      marginBottom: 22, textWrap: 'balance',
    }}>
      Your next call is in two hours.
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
      {TODAYS.map((b, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '12px 8px',
          borderBottom: i < TODAYS.length - 1 ? `1px solid ${T.hairSoft}` : 'none',
        }}>
          <div style={{
            fontFamily: 'Geist Mono, ui-monospace', fontSize: 11.5,
            color: b.hot ? T.blueDeep : T.muted, fontWeight: 600, width: 54, flexShrink: 0,
          }}>{b.time}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, letterSpacing: '-0.005em' }}>
              {b.name}
            </div>
            <div style={{ fontSize: 11.5, color: T.muted, marginTop: 1 }}>
              {b.org} · via {b.source}
            </div>
          </div>
          {b.hot && (
            <div style={{
              fontSize: 10, fontWeight: 600, color: T.blueDeep, background: T.blueTint1,
              padding: '3px 8px', borderRadius: 12, letterSpacing: '0.03em', textTransform: 'uppercase',
            }}>Next up</div>
          )}
        </div>
      ))}
    </div>

    <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
      <button style={{
        padding: '9px 14px', background: T.ink, color: '#fff',
        border: 'none', borderRadius: 9, fontSize: 12.5, fontWeight: 600,
        fontFamily: 'inherit', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        See full schedule {React.createElement(Ico.Arrow, { s: 12 })}
      </button>
      <div style={{ marginLeft: 'auto', fontSize: 11, color: T.mute2 }}>
        9 bookings this week
      </div>
    </div>
  </div>
);

// Recent leads — not a list of rows, a calm timeline in prose
const LEADS = [
  { when: '12 min ago', name: 'Marcus Leblanc',  org: 'Maple Ridge Dental', source: 'Google',    stage: 'Qualified', stageColor: T.good },
  { when: '47 min ago', name: 'Priya Shah',      org: 'Sunnybrook Plaza',    source: 'Meta',      stage: 'New',       stageColor: T.blue },
  { when: '2 hours ago',name: 'Daniel Okafor',   org: 'Okafor Roofing',      source: 'Referral',  stage: 'Booked',    stageColor: T.good },
  { when: '3 hours ago',name: 'Ana-Marie Cruz',  org: 'Harbour Dental Co.',  source: 'Google',    stage: 'New',       stageColor: T.blue },
  { when: '5 hours ago',name: 'Theo Iverson',    org: 'Iverson & Sons',      source: 'Meta',      stage: 'Contacted', stageColor: T.warn },
];

const RecentLeads = () => (
  <div style={{
    background: T.surface, borderRadius: T.rLg, padding: '28px 30px',
    boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
    minHeight: 320, display: 'flex', flexDirection: 'column',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
      <span style={{ color: T.blueDeep, display: 'flex' }}>{React.createElement(Ico.Users, { s: 15 })}</span>
      <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        New leads today
      </div>
      <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted }}>
        <span style={{ fontFamily: 'Geist Mono, ui-monospace', fontWeight: 600, color: T.ink }}>14</span> this week
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, flex: 1 }}>
      {LEADS.map((l, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'baseline', gap: 14,
          padding: '10px 0',
          borderBottom: i < LEADS.length - 1 ? `1px solid ${T.hairSoft}` : 'none',
        }}>
          <div style={{ width: 84, fontSize: 11, color: T.mute2, flexShrink: 0, fontFamily: 'Geist Mono, ui-monospace' }}>
            {l.when}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, color: T.ink, letterSpacing: '-0.005em', lineHeight: 1.4 }}>
              <span style={{ fontWeight: 600 }}>{l.name}</span>
              <span style={{ color: T.muted }}> from {l.org}</span>
              <span style={{ color: T.mute2 }}> · {l.source}</span>
            </div>
          </div>
          <div style={{
            fontSize: 10.5, fontWeight: 600, color: l.stageColor,
            background: l.stageColor === T.good ? T.goodTint : (l.stageColor === T.warn ? T.warnTint : T.blueTint1),
            padding: '3px 8px', borderRadius: 12, letterSpacing: '0.02em',
            flexShrink: 0,
          }}>{l.stage}</div>
        </div>
      ))}
    </div>

    <div style={{ marginTop: 14, display: 'flex', alignItems: 'center' }}>
      <button style={{
        padding: '8px 12px', background: 'transparent', color: T.ink2,
        border: `1px solid ${T.hair}`, borderRadius: 9, fontSize: 12.5, fontWeight: 500,
        fontFamily: 'inherit', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        All leads {React.createElement(Ico.Arrow, { s: 12 })}
      </button>
    </div>
  </div>
);

Object.assign(window, { TodaysBookings, RecentLeads });
