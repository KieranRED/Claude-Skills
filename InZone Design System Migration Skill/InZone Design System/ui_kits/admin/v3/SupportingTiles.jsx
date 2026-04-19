// SupportingTiles — just TWO more tiles. Not data-dense.
// (1) ProposalsCard — swipe through AI suggestions one at a time
// (2) HannahPulse — a calm ambient visualization, not a cockpit

const PROPOSALS = [
  {
    title: 'Tighten the HVAC objection rebuttal',
    body: 'When prospects say "we already have someone", Hannah currently pivots to price. She converts 3.2%. I\'d like her to acknowledge the existing provider first, then ask what\'s missing. Expected lift:',
    impact: '+6.4%',
    impactLabel: 'booked rate',
    scope: 'Meridian HVAC · 2 voices',
    risk: 'low',
  },
  {
    title: 'Drop the intro line after 8pm',
    body: 'Evening calls have a 22% higher hangup rate in the first 4 seconds. Skipping "Hi, this is Hannah from…" and opening with their name should recover most of those.',
    impact: '+2.1%',
    impactLabel: 'answer-to-book',
    scope: 'All clients · evenings only',
    risk: 'low',
  },
  {
    title: 'Re-route Apex calls through Voice 7',
    body: 'Voice 3 is warmer for HVAC but Apex is roofing. Voice 7 tested 11% better on roofing transcripts last week. I want to move Apex over for 48h and monitor.',
    impact: '+9.8%',
    impactLabel: 'booked rate',
    scope: 'Apex Roofing · all lines',
    risk: 'medium',
  },
];

const ProposalsCard = () => {
  const [idx, setIdx] = React.useState(0);
  const p = PROPOSALS[idx];
  return (
    <div style={{
      background: T.surface, borderRadius: T.rLg, padding: '28px 30px',
      boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
      position: 'relative', overflow: 'hidden',
      minHeight: 320, display: 'flex', flexDirection: 'column',
    }}>
      {/* Subtle corner glow */}
      <div aria-hidden style={{
        position: 'absolute', top: -60, right: -60, width: 220, height: 220,
        background: 'radial-gradient(closest-side, rgba(70,187,216,0.18), transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, position: 'relative' }}>
        <span style={{ color: T.blueDeep, display: 'flex' }}>{React.createElement(Ico.Sparkle, { s: 15 })}</span>
        <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          Proposal {idx + 1} of {PROPOSALS.length}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {PROPOSALS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: 22, height: 3, borderRadius: 2, border: 'none',
              background: i === idx ? T.blueDeep : T.blueTint2,
              cursor: 'pointer', padding: 0,
            }}/>
          ))}
        </div>
      </div>

      {/* Title */}
      <div style={{
        fontSize: 22, fontWeight: 600, color: T.ink, letterSpacing: '-0.02em',
        lineHeight: 1.25, marginBottom: 10, textWrap: 'balance',
      }}>{p.title}</div>

      {/* Body — with impact pill inline */}
      <p style={{
        fontSize: 14, lineHeight: 1.55, color: T.ink2, margin: 0, flex: 1,
        textWrap: 'pretty',
      }}>
        {p.body}{' '}
        <span style={{
          display: 'inline-flex', alignItems: 'baseline', gap: 4,
          fontWeight: 600, color: T.good, background: T.goodTint,
          padding: '2px 8px', borderRadius: 6,
        }}>
          {p.impact}
          <span style={{ fontSize: 11, fontWeight: 500, opacity: 0.8 }}>{p.impactLabel}</span>
        </span>
      </p>

      {/* Footer meta + actions */}
      <div style={{ display: 'flex', alignItems: 'center', marginTop: 22, gap: 10, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 11.5, color: T.muted, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: 'Geist Mono, ui-monospace' }}>{p.scope}</span>
          <span>·</span>
          <span style={{ textTransform: 'capitalize' }}>
            <span style={{ width: 5, height: 5, borderRadius: 3, background: p.risk === 'low' ? T.good : T.warn, display: 'inline-block', marginRight: 4, verticalAlign: 'middle' }}/>
            {p.risk} risk
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
          <button onClick={() => setIdx((idx - 1 + PROPOSALS.length) % PROPOSALS.length)} style={btnTile('ghost')}>
            Skip
          </button>
          <button style={btnTile('dark')}>
            Approve {React.createElement(Ico.Check, { s: 13 })}
          </button>
        </div>
      </div>
    </div>
  );
};

// Hannah pulse — calm ambient viz, not a cockpit
const HannahPulse = () => {
  // 40 bars of pseudo-waveform
  const bars = Array.from({ length: 40 }, (_, i) => {
    const a = Math.sin(i * 0.4) * 0.35 + Math.cos(i * 0.22) * 0.3 + 0.5;
    return Math.max(0.15, Math.min(1, a));
  });
  return (
    <div style={{
      background: T.zoneGrad, borderRadius: T.rLg, padding: '28px 30px',
      boxShadow: T.shadowHero,
      position: 'relative', overflow: 'hidden', color: '#fff',
      minHeight: 320, display: 'flex', flexDirection: 'column',
    }}>
      {/* Grain overlay for texture */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, backgroundImage: grainSVG, opacity: 0.3,
        mixBlendMode: 'overlay', pointerEvents: 'none',
      }}/>
      {/* Glow accent */}
      <div aria-hidden style={{
        position: 'absolute', bottom: -100, left: -80, width: 300, height: 300,
        background: 'radial-gradient(closest-side, rgba(255,255,255,0.25), transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
        <span style={{ display: 'flex', opacity: 0.9 }}>{React.createElement(Ico.Phone, { s: 16 })}</span>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', opacity: 0.85 }}>Hannah</div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.18)', padding: '4px 10px', borderRadius: 20 }}>
          <span style={{ width: 5, height: 5, borderRadius: 3, background: '#7DFFB2', boxShadow: '0 0 6px #7DFFB2' }}/>
          4 live
        </div>
      </div>

      {/* Ambient headline — not a metric, a feeling */}
      <div style={{ marginTop: 18, position: 'relative' }}>
        <div style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400, fontStyle: 'italic', fontSize: 30, letterSpacing: '-0.02em', lineHeight: 1.15, textWrap: 'balance' }}>
          She's on it.
        </div>
        <div style={{ fontSize: 13.5, opacity: 0.85, marginTop: 8, lineHeight: 1.5, maxWidth: 320, textWrap: 'pretty' }}>
          47 demos booked today across Apex, Meridian, and Solar Bay. Answer rate holding at 96%.
        </div>
      </div>

      {/* Waveform — ambient, not data */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 3, marginTop: 22, position: 'relative' }}>
        {bars.map((b, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${b * 60 + 10}px`,
            background: `rgba(255,255,255,${0.4 + b * 0.4})`,
            borderRadius: 2,
          }}/>
        ))}
      </div>

      {/* Footer meta */}
      <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 20, fontSize: 11, opacity: 0.85, position: 'relative' }}>
        <span>96% answer</span>
        <span style={{ opacity: 0.5 }}>·</span>
        <span>3:42 avg</span>
        <span style={{ opacity: 0.5 }}>·</span>
        <span>$14.20 per booking</span>
        <button style={{
          marginLeft: 'auto', background: 'rgba(255,255,255,0.18)', border: 'none',
          color: '#fff', fontSize: 12, fontWeight: 500, padding: '6px 12px',
          borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          Listen live {React.createElement(Ico.Arrow, { s: 12 })}
        </button>
      </div>
    </div>
  );
};

const btnTile = (kind) => ({
  display: 'flex', alignItems: 'center', gap: 6,
  padding: kind === 'dark' ? '9px 14px' : '9px 14px',
  background: kind === 'dark' ? T.ink : 'transparent',
  color: kind === 'dark' ? '#fff' : T.ink2,
  border: kind === 'dark' ? 'none' : `1px solid ${T.hair}`,
  borderRadius: 9, fontSize: 12.5, fontWeight: 600,
  fontFamily: 'inherit', cursor: 'pointer',
  letterSpacing: '-0.005em',
});

Object.assign(window, { ProposalsCard, HannahPulse });
