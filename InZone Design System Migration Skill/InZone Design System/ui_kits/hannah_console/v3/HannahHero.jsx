// HannahHero — the Overview tab's editorial top strip.
// Gradient canvas with ambient waveform, Fraunces headline, one sentence of prose.
// NOT a KPI bento. The numbers are inline.

const HannahHero = () => {
  // 80 bars of ambient waveform
  const bars = Array.from({ length: 80 }, (_, i) => {
    const a = Math.sin(i * 0.3) * 0.3 + Math.cos(i * 0.17) * 0.3 + 0.5;
    return Math.max(0.12, Math.min(1, a));
  });
  return (
    <section style={{
      background: T.zoneGrad, borderRadius: T.rLg, padding: '36px 44px 32px',
      boxShadow: T.shadowHero,
      position: 'relative', overflow: 'hidden', color: '#fff',
      minHeight: 260,
    }}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0, backgroundImage: grainSVG, opacity: 0.28,
        mixBlendMode: 'overlay', pointerEvents: 'none',
      }}/>
      <div aria-hidden style={{
        position: 'absolute', bottom: -140, right: -80, width: 400, height: 400,
        background: 'radial-gradient(closest-side, rgba(255,255,255,0.22), transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Eyebrow + live chip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
        <span style={{ display: 'flex', opacity: 0.9 }}>{React.createElement(Ico.Phone, { s: 15 })}</span>
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.9 }}>
          Hannah · voice console
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, background: 'rgba(255,255,255,0.18)', padding: '5px 11px', borderRadius: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: '#7DFFB2', boxShadow: '0 0 8px #7DFFB2' }}/>
            3 live
          </div>
          <button style={{
            padding: '7px 13px', background: 'rgba(255,255,255,0.18)', color: '#fff',
            border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 500,
            fontFamily: 'inherit', cursor: 'pointer',
          }}>Pause</button>
          <button style={{
            padding: '7px 14px', background: '#fff', color: T.blueDeep,
            border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
          }}>New test call</button>
        </div>
      </div>

      {/* Big editorial headline */}
      <h1 style={{
        fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400, fontStyle: 'italic',
        fontSize: 48, lineHeight: 1.1, letterSpacing: '-0.02em',
        color: '#fff', margin: '24px 0 12px', position: 'relative',
        textWrap: 'balance',
      }}>
        She's on it.
      </h1>

      <p style={{
        fontSize: 16.5, lineHeight: 1.55, color: 'rgba(255,255,255,0.88)',
        margin: 0, maxWidth: 680, position: 'relative', textWrap: 'pretty',
      }}>
        <PillNum>412 calls today</PillNum> across your 14 clients.{' '}
        Answer rate holding at <PillNum>96%</PillNum>, booked rate at <PillNum>33%</PillNum>.
        Average handle <PillNum>3:42</PillNum>, cost per booking <PillNum>$14.20</PillNum> — best week this quarter.
      </p>

      {/* Ambient waveform */}
      <div style={{
        position: 'relative', marginTop: 26,
        display: 'flex', alignItems: 'flex-end', gap: 3, height: 60,
      }}>
        {bars.map((b, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${b * 50 + 8}px`,
            background: `rgba(255,255,255,${0.35 + b * 0.45})`,
            borderRadius: 2,
          }}/>
        ))}
      </div>
    </section>
  );
};

const PillNum = ({ children }) => (
  <span style={{
    color: '#fff', fontWeight: 600,
    background: 'rgba(255,255,255,0.18)',
    padding: '1px 7px', borderRadius: 5,
    textWrap: 'nowrap',
    boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
  }}>{children}</span>
);

window.HannahHero = HannahHero;
