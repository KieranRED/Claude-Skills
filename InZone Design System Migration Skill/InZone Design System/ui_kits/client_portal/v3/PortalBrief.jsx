// PortalBrief — the editorial hero, but softer than admin.
// Co-signed by the InZone team (not just OpenClaw). Numbers woven into prose.
// Data corresponds to real fields from /portal page.tsx query.

const PortalBrief = ({
  accountName = 'Apex Roofing',
  industryName = 'Roofing',
  weekLeads = 14,
  weekCalls = 38,
  successRate = 72,
  upcomingBookings = 9,
  pendingCreatives = 3,
}) => (
  <section style={{
    background: T.surface,
    borderRadius: T.rLg,
    boxShadow: T.shadowHero,
    padding: '36px 44px 32px',
    position: 'relative', overflow: 'hidden',
    border: `1px solid ${T.hairSoft}`,
  }}>
    <div aria-hidden style={{
      position: 'absolute', top: 0, right: 0, width: 460, height: 280,
      background: 'radial-gradient(closest-side, rgba(70,187,216,0.14), transparent 70%)',
      pointerEvents: 'none',
    }}/>

    {/* Co-signed header — builds trust */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{
          width: 28, height: 28, borderRadius: 14, background: '#FFD79B',
          border: '2px solid #fff', color: '#7A4B10', fontSize: 10, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
        }}>KL</div>
        <div style={{
          width: 28, height: 28, borderRadius: 14, background: T.zoneGrad,
          border: '2px solid #fff', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginLeft: -10, zIndex: 1,
        }}>
          {React.createElement(Ico.Sparkle, { s: 13 })}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11.5, fontWeight: 600, color: T.blueDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          Your InZone team · with OpenClaw
        </div>
        <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>Week of 14–20 April · sent 6 minutes ago</div>
      </div>
      <div style={{
        marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6,
        fontSize: 11, color: T.good, fontWeight: 600,
        background: T.goodTint, padding: '5px 10px', borderRadius: 20,
        whiteSpace: 'nowrap', flexShrink: 0,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: T.good }}/>
        Everything on track
      </div>
    </div>

    {/* Warm greeting */}
    <h1 style={{
      fontFamily: 'Fraunces, Georgia, serif',
      fontWeight: 400, fontStyle: 'italic',
      fontSize: 40, lineHeight: 1.15, letterSpacing: '-0.02em',
      color: T.ink, margin: '0 0 8px', position: 'relative',
    }}>
      Good afternoon, Hannah.
    </h1>

    {/* The prose brief */}
    <p style={{
      fontSize: 19, lineHeight: 1.55, color: T.ink2, letterSpacing: '-0.005em',
      margin: '18px 0 0', maxWidth: 820, position: 'relative', textWrap: 'pretty',
    }}>
      A strong week for {accountName}. We brought in{' '}
      <Num good>{weekLeads} new leads</Num>, and Hannah had{' '}
      <Num>{weekCalls} conversations</Num> — connecting with{' '}
      <Num good>{successRate}%</Num> of them.{' '}
      You've got <Num accent>{upcomingBookings} bookings on the calendar</Num>,{' '}
      with your next one at <Num>3:00pm today</Num> — Marcus Leblanc at Maple Ridge.
      {pendingCreatives > 0 && (
        <>
          {' '}We've also sent over <Num accent>{pendingCreatives} new ads</Num> for your review when you have a moment.
        </>
      )}
    </p>

    {/* Primary action + context */}
    <div style={{ marginTop: 28, display: 'flex', gap: 10, alignItems: 'center', position: 'relative', flexWrap: 'wrap' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '12px 20px', background: T.zoneGrad, color: '#fff',
        border: 'none', borderRadius: 12, fontSize: 13.5, fontWeight: 600,
        fontFamily: 'inherit', cursor: 'pointer',
        boxShadow: '0 4px 14px rgba(43,143,209,0.35), inset 0 1px 0 rgba(255,255,255,0.3)',
        letterSpacing: '-0.005em',
      }}>
        <span style={{ whiteSpace: 'nowrap' }}>See today's bookings</span>
        {React.createElement(Ico.Arrow, { s: 14 })}
      </button>
      <button style={{
        padding: '12px 18px', background: 'transparent', color: T.ink2,
        border: `1px solid ${T.hair}`, borderRadius: 12, fontSize: 13.5, fontWeight: 500,
        fontFamily: 'inherit', cursor: 'pointer',
      }}>
        Read this week's report
      </button>
      <div style={{ marginLeft: 'auto', fontSize: 11.5, color: T.muted, fontStyle: 'italic' }}>
        {industryName} · scoped to your account
      </div>
    </div>
  </section>
);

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

window.PortalBrief = PortalBrief;
