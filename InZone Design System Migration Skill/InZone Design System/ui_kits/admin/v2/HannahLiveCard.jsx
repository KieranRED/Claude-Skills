// HannahLiveCard — the hero tile. Shows live call waveform, active/queued counts,
// OpenClaw proposals in-line. This is the "moment" tile that commits to blue gradient.

const ACTIVE_CALLS = [
  { client: 'Apex Roofing', phone: '+1 (512) 555-0127', duration: '2:14', sentiment: 'warm',    booked: null },
  { client: 'Meridian HVAC', phone: '+1 (305) 555-0391', duration: '0:42', sentiment: 'neutral', booked: null },
  { client: 'Apex Roofing', phone: '+1 (512) 555-0419', duration: '4:51', sentiment: 'hot',     booked: true },
  { client: 'Solar Bay',     phone: '+1 (408) 555-0663', duration: '1:08', sentiment: 'cold',    booked: false },
];

const HannahLiveCard = () => {
  const bars = Array.from({ length: 48 }, (_, i) => {
    // deterministic pseudo waveform
    const a = Math.sin(i * 0.55) * 0.4 + Math.cos(i * 0.31) * 0.3 + 0.55;
    return Math.max(0.15, Math.min(1, a));
  });
  return (
    <div style={{
      background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14,
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      {/* Gradient header strip */}
      <div style={{
        background: C.gradient, padding: '14px 18px', color: '#fff',
        display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
      }}>
        <div style={{ width: 38, height: 38, borderRadius: 11, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.25)' }}>
          <I.Phone s={18}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.85 }}>Hannah · Live ops</div>
          <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 1 }}>4 calls in progress · 12 queued</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.18)', padding: '5px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: '#7DFFB2', boxShadow: '0 0 6px #7DFFB2' }}/>
          LIVE
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px', display: 'flex', gap: 16, borderBottom: `1px solid ${C.borderSoft}` }}>
        {/* Waveform */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10.5, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Aggregate voice energy · last 60s</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, height: 44 }}>
            {bars.map((b, i) => (
              <div key={i} style={{
                flex: 1,
                height: `${b * 100}%`,
                background: i > 40 ? C.blue : (i > 20 ? C.blueLight : C.blueSoft2),
                borderRadius: 2,
                transition: 'height 200ms ease',
              }}/>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 12 }}>
            <Stat label="Answer rate" value="96%"/>
            <Stat label="Avg duration" value="3:42"/>
            <Stat label="Booked today" value="47"/>
            <Stat label="Cost / booking" value="$14.20"/>
          </div>
        </div>

        {/* OpenClaw proposals */}
        <div style={{ width: 260, borderLeft: `1px solid ${C.borderSoft}`, paddingLeft: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <span style={{ color: C.blue, display: 'flex' }}><I.Sparkles s={14}/></span>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.text, letterSpacing: '0.02em' }}>OpenClaw proposals</span>
            <span style={{ fontSize: 10, fontWeight: 600, color: C.blue, background: C.blueSoft2, padding: '1px 5px', borderRadius: 8, marginLeft: 'auto' }}>3</span>
          </div>
          <Proposal title="Tighten objection rebuttal for HVAC" impact="+6.4%" status="pending"/>
          <Proposal title="Drop intro line for evening calls" impact="+2.1%" status="pending"/>
          <Proposal title="Re-route Apex calls through Voice 7" impact="+9.8%" status="monitoring"/>
        </div>
      </div>

      {/* Call list */}
      <div>
        {ACTIVE_CALLS.map((call, i) => (
          <CallRow key={i} {...call}/>
        ))}
      </div>
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div>
    <div style={{ fontSize: 10.5, color: C.muted, marginBottom: 2 }}>{label}</div>
    <div style={{ fontSize: 14, fontWeight: 600, color: C.text, fontFamily: 'Geist, system-ui', letterSpacing: '-0.01em' }}>{value}</div>
  </div>
);

const Proposal = ({ title, impact, status }) => (
  <div style={{ padding: '8px 0', borderBottom: `1px dashed ${C.borderSoft}`, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 11.5, fontWeight: 500, color: C.text, lineHeight: 1.35 }}>{title}</div>
      <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: C.success, fontWeight: 600 }}>{impact} booked</span>
        <span>·</span>
        <span>{status === 'monitoring' ? 'monitoring 48h' : 'awaiting approval'}</span>
      </div>
    </div>
    {status === 'pending' && (
      <button style={{ fontSize: 10.5, fontWeight: 600, color: C.blue, background: C.blueSoft, border: 'none', borderRadius: 5, padding: '3px 7px', cursor: 'pointer', fontFamily: 'inherit' }}>Review</button>
    )}
  </div>
);

const sentimentColor = { hot: C.danger, warm: '#E67E22', neutral: C.muted, cold: C.info };
const CallRow = ({ client, phone, duration, sentiment, booked }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', borderBottom: `1px solid ${C.borderSoft}` }}>
    <div style={{ width: 7, height: 7, borderRadius: 4, background: C.success, flexShrink: 0, boxShadow: `0 0 0 3px ${C.successSoft}` }}/>
    <div style={{ width: 120, fontSize: 12, fontWeight: 600, color: C.text }}>{client}</div>
    <div style={{ flex: 1, fontSize: 11.5, color: C.muted, fontFamily: 'Geist Mono, ui-monospace' }}>{phone}</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: sentimentColor[sentiment], fontWeight: 600, textTransform: 'capitalize' }}>
      <span style={{ width: 6, height: 6, borderRadius: 3, background: sentimentColor[sentiment] }}/>
      {sentiment}
    </div>
    <div style={{ width: 52, textAlign: 'right', fontSize: 11, color: C.text2, fontFamily: 'Geist Mono, ui-monospace' }}>{duration}</div>
    {booked === true && <span style={{ fontSize: 10, fontWeight: 600, color: C.success, background: C.successSoft, padding: '2px 7px', borderRadius: 4 }}>BOOKED</span>}
    {booked === false && <span style={{ fontSize: 10, fontWeight: 600, color: C.muted, background: C.bg, padding: '2px 7px', borderRadius: 4 }}>NO INT.</span>}
    {booked === null && <span style={{ fontSize: 10, fontWeight: 600, color: C.warn, background: C.warnSoft, padding: '2px 7px', borderRadius: 4 }}>TALKING</span>}
    <button style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', padding: 4, display: 'flex' }}><I.Play s={12}/></button>
  </div>
);

window.HannahLiveCard = HannahLiveCard;
