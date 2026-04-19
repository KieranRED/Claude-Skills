// Backdrop — layered glows + abstract blue shapes + grain
// This sits BEHIND everything on the page. Cinematic depth.

const Backdrop = () => (
  <div aria-hidden style={{
    position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
    background: T.bgBase,
    overflow: 'hidden',
  }}>
    {/* Big soft glow top-right */}
    <div style={{
      position: 'absolute', top: -280, right: -200, width: 900, height: 900,
      background: 'radial-gradient(closest-side, rgba(70,187,216,0.35), rgba(43,143,209,0.12), transparent 70%)',
      filter: 'blur(40px)',
    }}/>
    {/* Softer glow bottom-left */}
    <div style={{
      position: 'absolute', bottom: -300, left: -150, width: 700, height: 700,
      background: 'radial-gradient(closest-side, rgba(186,216,242,0.55), rgba(213,234,249,0.25), transparent 70%)',
      filter: 'blur(50px)',
    }}/>
    {/* A soft shape — abstract zone curve */}
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.5 }}
      preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
      <defs>
        <linearGradient id="zoneShape" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#46BBD8" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="#0F6FBD" stopOpacity="0.08"/>
        </linearGradient>
        <filter id="softBlur"><feGaussianBlur stdDeviation="30"/></filter>
      </defs>
      <path filter="url(#softBlur)" fill="url(#zoneShape)"
        d="M-50 420 Q 300 200, 700 340 T 1500 260 L 1500 -50 L -50 -50 Z"/>
    </svg>
    {/* Grain */}
    <div style={{
      position: 'absolute', inset: 0, backgroundImage: grainSVG,
      opacity: 0.4, mixBlendMode: 'multiply',
    }}/>
  </div>
);

window.Backdrop = Backdrop;
