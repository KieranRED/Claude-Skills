// OpenClawBrief — the hero. Written like a morning memo from your AI operator.
// This IS the dashboard. Numbers are woven into prose. Feels personal, not clinical.

const OpenClawBrief = () => (
  <section style={{
    background: T.surface,
    borderRadius: T.rLg,
    boxShadow: T.shadowHero,
    padding: '36px 44px 32px',
    position: 'relative', overflow: 'hidden',
    border: `1px solid ${T.hairSoft}`,
  }}>
    {/* Subtle gradient wash on card */}
    <div aria-hidden style={{
      position: 'absolute', top: 0, right: 0, width: 420, height: 280,
      background: 'radial-gradient(closest-side, rgba(70,187,216,0.14), transparent 70%)',
      pointerEvents: 'none',
    }}/>

    {/* Top row: OpenClaw signature */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, position: 'relative' }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: T.zoneGrad, boxShadow: '0 4px 12px rgba(43,143,209,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
      }}>
        {React.createElement(Ico.Sparkle, { s: 16 })}
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>OpenClaw · Morning brief</div>
        <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>Sunday, 19 April · generated 6 minutes ago</div>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: T.good, fontWeight: 600, background: T.goodTint, padding: '5px 10px', borderRadius: 20, whiteSpace: 'nowrap', flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: T.good }}/>
        All systems nominal
      </div>
    </div>

    {/* Editorial greeting */}
    <h1 style={{
      fontFamily: 'Fraunces, Georgia, serif',
      fontWeight: 400, fontStyle: 'italic',
      fontSize: 40, lineHeight: 1.15, letterSpacing: '-0.02em',
      color: T.ink, margin: '0 0 8px', position: 'relative',
    }}>
      Good afternoon, Kieran.
    </h1>

    {/* The prose brief — numbers woven in, with gentle highlights */}
    <p style={{
      fontSize: 19, lineHeight: 1.55, color: T.ink2, letterSpacing: '-0.005em',
      margin: '18px 0 0', maxWidth: 780, position: 'relative', textWrap: 'pretty',
    }}>
      Hannah booked <Num good>47 demos</Num> overnight across your 14 clients — a quiet lift of{' '}
      <Num good>+9%</Num> over last Sunday. <Num>Apex Roofing</Num> continues to carry the portfolio;{' '}
      <Num bad>Solar Bay</Num> is the one to watch — their <Num>winter rebate</Num> creative is fatiguing fast.
      I've drafted <Num accent>three prompt changes</Num> that should lift conversion by <Num good>~6%</Num>,
      and there are <Num accent>eight creatives</Num> waiting for your eye.
    </p>

    {/* Primary action — feels like one clear thing */}
    <div style={{ marginTop: 28, display: 'flex', gap: 10, alignItems: 'center', position: 'relative' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '12px 20px', background: T.zoneGrad, color: '#fff',
        border: 'none', borderRadius: 12, fontSize: 13.5, fontWeight: 600,
        fontFamily: 'inherit', cursor: 'pointer',
        boxShadow: '0 4px 14px rgba(43,143,209,0.35), inset 0 1px 0 rgba(255,255,255,0.3)',
        letterSpacing: '-0.005em',
      }}>
        <span style={{ whiteSpace: 'nowrap' }}>Review with me</span>
        {React.createElement(Ico.Arrow, { s: 14 })}
      </button>
      <button style={{
        padding: '12px 18px', background: 'transparent', color: T.ink2,
        border: `1px solid ${T.hair}`, borderRadius: 12, fontSize: 13.5, fontWeight: 500,
        fontFamily: 'inherit', cursor: 'pointer',
      }}>
        Read the full brief
      </button>
      <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted, fontStyle: 'italic' }}>
        11 proposals · 8 approvals · 1 risk
      </div>
    </div>
  </section>
);

// Number highlight used inline in prose — subtle colored underline, like a link
const Num = ({ children, good, bad, accent }) => {
  const color = bad ? T.bad : (good ? T.good : (accent ? T.blueDeep : T.ink));
  const bg = bad ? T.badTint : (good ? T.goodTint : (accent ? T.blueTint1 : 'transparent'));
  return (
    <span style={{
      color, fontWeight: 600, background: bg,
      padding: '1px 7px', borderRadius: 5,
      textWrap: 'nowrap',
      boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
    }}>{children}</span>
  );
};

window.OpenClawBrief = OpenClawBrief;
