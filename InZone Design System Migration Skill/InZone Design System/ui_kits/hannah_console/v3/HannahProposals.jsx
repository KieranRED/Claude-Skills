// HannahProposals — the right-rail companion on the Overview tab.
// Proposals for prompt changes. One at a time, Fraunces tone, not a queue.

const PROPOSALS = [
  {
    title: 'Tighten the HVAC objection rebuttal',
    body: 'When prospects say they "already have someone", she pivots straight to price. Converts 3.2%. I\'d acknowledge the existing provider first, then ask what\'s missing.',
    impact: '+6.4%',
    impactLabel: 'booked rate',
    scope: 'Meridian HVAC · 2 voices',
    risk: 'low',
  },
  {
    title: 'Skip the intro after 8pm',
    body: 'Evening calls have a 22% higher hangup rate in the first 4 seconds. Drop "Hi, this is Hannah from…" and open with the lead\'s first name instead.',
    impact: '+2.1%',
    impactLabel: 'answer → book',
    scope: 'All clients · evenings',
    risk: 'low',
  },
  {
    title: 'Move Apex to Voice 7',
    body: 'Voice 3 tested warmer for HVAC, but Apex is roofing — Voice 7 ran 11% better on roofing transcripts last week. Try a 48h pilot.',
    impact: '+9.8%',
    impactLabel: 'booked rate',
    scope: 'Apex Roofing · all lines',
    risk: 'medium',
  },
];

const HannahProposals = () => {
  const [idx, setIdx] = React.useState(0);
  const p = PROPOSALS[idx];
  return (
    <div style={{
      background: T.surface, borderRadius: T.rLg, padding: '26px 28px',
      boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      height: '100%',
    }}>
      <div aria-hidden style={{
        position: 'absolute', top: -60, right: -60, width: 200, height: 200,
        background: 'radial-gradient(closest-side, rgba(70,187,216,0.18), transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, position: 'relative' }}>
        <span style={{ color: T.blueDeep, display: 'flex' }}>{React.createElement(Ico.Sparkle, { s: 15 })}</span>
        <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          OpenClaw · proposal {idx + 1} of {PROPOSALS.length}
        </div>
      </div>

      <div style={{
        fontFamily: 'Fraunces, Georgia, serif', fontWeight: 500, fontStyle: 'italic',
        fontSize: 22, color: T.ink, letterSpacing: '-0.02em',
        lineHeight: 1.25, marginBottom: 12, textWrap: 'balance',
      }}>{p.title}</div>

      <p style={{
        fontSize: 13.5, lineHeight: 1.55, color: T.ink2, margin: 0, flex: 1,
        textWrap: 'pretty',
      }}>
        {p.body}{' '}
        <span style={{
          display: 'inline-flex', alignItems: 'baseline', gap: 4,
          fontWeight: 600, color: T.good, background: T.goodTint,
          padding: '2px 8px', borderRadius: 6, marginTop: 6,
        }}>
          {p.impact}
          <span style={{ fontSize: 11, fontWeight: 500, opacity: 0.8 }}>{p.impactLabel}</span>
        </span>
      </p>

      <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 11, color: T.muted, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: 'Geist Mono, ui-monospace' }}>{p.scope}</span>
          <span>·</span>
          <span>
            <span style={{ width: 5, height: 5, borderRadius: 3, background: p.risk === 'low' ? T.good : T.warn, display: 'inline-block', marginRight: 4, verticalAlign: 'middle' }}/>
            {p.risk} risk
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginTop: 14, alignItems: 'center' }}>
        <button onClick={() => setIdx((idx - 1 + PROPOSALS.length) % PROPOSALS.length)} style={{
          padding: '8px 12px', background: 'transparent', color: T.ink2,
          border: `1px solid ${T.hair}`, borderRadius: 8, fontSize: 12, fontWeight: 500,
          fontFamily: 'inherit', cursor: 'pointer',
        }}>Skip</button>
        <button style={{
          padding: '8px 14px', background: T.ink, color: '#fff',
          border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600,
          fontFamily: 'inherit', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          Approve {React.createElement(Ico.Check, { s: 11 })}
        </button>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 3 }}>
          {PROPOSALS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: 16, height: 3, borderRadius: 2, border: 'none',
              background: i === idx ? T.blueDeep : T.blueTint2,
              cursor: 'pointer', padding: 0,
            }}/>
          ))}
        </div>
      </div>
    </div>
  );
};

// Conversion funnel — shown below proposals, compact
const FUNNEL = [
  ['Dialed',    412, 1.00],
  ['Answered',  396, 0.96],
  ['Qualified', 312, 0.76],
  ['Scheduled', 181, 0.44],
  ['Booked',    136, 0.33],
];

const FunnelMini = () => (
  <div style={{
    background: T.surface, borderRadius: T.rLg, padding: '22px 26px',
    boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
  }}>
    <div style={{ fontSize: 12, fontWeight: 600, color: T.muted, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 14 }}>
      Today's funnel
    </div>
    {FUNNEL.map(([label, v, pct], i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < FUNNEL.length - 1 ? 10 : 0 }}>
        <div style={{ width: 74, fontSize: 12, color: T.ink2, fontWeight: 500 }}>{label}</div>
        <div style={{ flex: 1, height: 10, background: T.blueTint1, borderRadius: 5, overflow: 'hidden' }}>
          <div style={{
            width: `${pct * 100}%`, height: '100%',
            background: i === FUNNEL.length - 1 ? T.good : T.zoneGrad,
            borderRadius: 5,
          }}/>
        </div>
        <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 12, fontWeight: 600, color: T.ink, width: 36, textAlign: 'right' }}>{v}</div>
      </div>
    ))}
  </div>
);

Object.assign(window, { HannahProposals, FunnelMini });
