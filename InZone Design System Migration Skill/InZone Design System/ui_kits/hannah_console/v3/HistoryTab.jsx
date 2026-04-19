// HistoryTab — calm call log + transcript drawer.
// Left: list of calls (selectable). Right: full transcript of the selected call.
// Hannah's lines are Fraunces italic, lead's lines are Geist regular.

const CALLS = [
  { id: 'c1', time: '14:23', date: 'Today', name: 'Jamie Whitfield',  client: 'Acme Roofing',    outcome: 'Booked',       outcomeColor: 'good',   duration: '4:12', sentiment: 0.82 },
  { id: 'c2', time: '13:51', date: 'Today', name: 'Marcus Chen',      client: 'Acme Roofing',    outcome: 'No answer',    outcomeColor: 'muted',  duration: '0:28', sentiment: null },
  { id: 'c3', time: '13:02', date: 'Today', name: 'Priya Shah',       client: 'Clearline Solar', outcome: 'Scheduled',    outcomeColor: 'blue',   duration: '3:47', sentiment: 0.71 },
  { id: 'c4', time: '11:05', date: 'Today', name: 'Terry Wallace',    client: 'Brightpath HVAC', outcome: 'Declined',     outcomeColor: 'bad',    duration: '2:14', sentiment: 0.22 },
  { id: 'c5', time: '10:33', date: 'Today', name: 'Sofia Lang',       client: 'Acme Roofing',    outcome: 'Booked',       outcomeColor: 'good',   duration: '5:02', sentiment: 0.91 },
  { id: 'c6', time: '09:47', date: 'Today', name: 'David Kim',        client: 'Acme Roofing',    outcome: 'Booked',       outcomeColor: 'good',   duration: '3:21', sentiment: 0.78 },
  { id: 'c7', time: '09:12', date: 'Today', name: 'Aisha Patel',      client: 'Clearline Solar', outcome: 'No answer',    outcomeColor: 'muted',  duration: '0:30', sentiment: null },
  { id: 'c8', time: '08:02', date: 'Today', name: 'Thomas Ryan',      client: 'Brightpath HVAC', outcome: 'Call failed',  outcomeColor: 'bad',    duration: '0:02', sentiment: null },
  { id: 'c9', time: '18:44', date: 'Yesterday', name: 'Elena Ruiz',   client: 'Acme Roofing',    outcome: 'Booked',       outcomeColor: 'good',   duration: '4:55', sentiment: 0.88 },
  { id: 'c10', time: '17:31', date: 'Yesterday', name: 'Kwame Boateng', client: 'Clearline Solar', outcome: 'Scheduled',  outcomeColor: 'blue',   duration: '3:12', sentiment: 0.66 },
  { id: 'c11', time: '16:02', date: 'Yesterday', name: 'Rhea Iyer',   client: 'Acme Roofing',    outcome: 'Declined',     outcomeColor: 'bad',    duration: '1:48', sentiment: 0.31 },
  { id: 'c12', time: '14:18', date: 'Yesterday', name: 'Leo Park',    client: 'Brightpath HVAC', outcome: 'Booked',       outcomeColor: 'good',   duration: '4:31', sentiment: 0.84 },
];

// Transcript for the selected call — real-feeling conversation
const TRANSCRIPT = {
  c1: [
    { who: 'H', text: 'Hi, is this Jamie?' },
    { who: 'L', text: 'Yeah, this is him.' },
    { who: 'H', text: "Great — this is Hannah from Acme Roofing. You filled out the form on our site about a roof inspection. Is now a decent time?" },
    { who: 'L', text: "Uh, yeah — couple minutes. What's this about again?" },
    { who: 'H', text: "Just confirming the details so we can get someone out. Your roof — is it showing any leaks, or is this more preventive?" },
    { who: 'L', text: "Honestly, a bit of both. There's a stain on the ceiling in the back bedroom, and it's maybe twelve years old." },
    { who: 'H', text: 'Got it — that sounds like the kind of thing worth looking at soon. I have Thursday at 3pm or Friday morning. Does either work for you?' },
    { who: 'L', text: "Thursday at 3 works." },
    { who: 'H', text: 'Perfect — I\'ll lock that in. Our tech Marcus will come by, inspection takes about 45 minutes. Quote\'s free, no pressure. Anything else I should know?' },
    { who: 'L', text: 'Nope. Thursday at 3.' },
    { who: 'H', text: 'Thanks Jamie — you\'ll get a text reminder tomorrow. Have a good one.' },
    { who: 'outcome', text: 'Booked · Thursday 3:00pm with Marcus' },
  ],
  c5: [
    { who: 'H', text: 'Hi, is this Sofia?' },
    { who: 'L', text: 'It is.' },
    { who: 'H', text: "This is Hannah from Acme Roofing — you requested a quote on storm damage. Got a couple of minutes?" },
    { who: 'L', text: "Sure, go ahead." },
    { who: 'H', text: "Thanks. Can you tell me roughly when the damage happened?" },
    { who: 'L', text: "The storm two weeks ago. Some shingles came off, and the gutter on the south side is hanging." },
    { who: 'H', text: "Sorry to hear — that sounds like something our insurance specialist should take a look at. Have you filed a claim yet?" },
    { who: 'L', text: "I started, but I'm not sure what to put for the damage estimate." },
    { who: 'H', text: "We'll help with that. I can send Ben out — he does the insurance assessments. Tuesday afternoon, or Wednesday morning?" },
    { who: 'L', text: "Wednesday morning." },
    { who: 'H', text: "9am or 10am?" },
    { who: 'L', text: "9." },
    { who: 'H', text: "Wednesday at 9. I'll email the intake form tonight — takes 2 minutes. Sound good?" },
    { who: 'L', text: "Yep, thanks." },
    { who: 'outcome', text: 'Booked · Wednesday 9:00am with Ben · Insurance intake sent' },
  ],
};

const outcomeColor = (k) => ({
  good:  { fg: T.good,  bg: T.goodTint },
  bad:   { fg: T.bad,   bg: T.badTint },
  blue:  { fg: T.blueDeep, bg: T.blueTint1 },
  muted: { fg: T.muted, bg: 'rgba(150,160,180,0.12)' },
})[k];

const HistoryTab = () => {
  const [selected, setSelected] = React.useState('c1');
  const [filter, setFilter] = React.useState('all');

  const groups = React.useMemo(() => {
    const map = {};
    CALLS.filter(c => filter === 'all' || (filter === 'booked' ? c.outcomeColor === 'good' : c.outcomeColor !== 'good'))
      .forEach(c => { (map[c.date] ||= []).push(c); });
    return map;
  }, [filter]);

  const sel = CALLS.find(c => c.id === selected);
  const script = TRANSCRIPT[selected] || TRANSCRIPT.c1;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: 18, alignItems: 'start' }}>
      {/* LEFT — call list */}
      <div style={{
        background: T.surface, borderRadius: T.rLg,
        boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
        overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 20px', borderBottom: `1px solid ${T.hairSoft}` }}>
          <div style={{
            fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic',
            fontSize: 20, color: T.ink, letterSpacing: '-0.015em', marginBottom: 6,
          }}>Every call, every word.</div>
          <div style={{ fontSize: 12, color: T.muted }}>
            <span style={{ fontFamily: 'Geist Mono, ui-monospace', fontWeight: 600, color: T.ink }}>412</span> today ·{' '}
            <span style={{ fontFamily: 'Geist Mono, ui-monospace', fontWeight: 600, color: T.ink }}>2,114</span> this week
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
            {[
              ['all', 'All'],
              ['booked', 'Booked'],
              ['other', 'Other'],
            ].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{
                padding: '6px 12px', fontSize: 11.5, fontWeight: 600,
                background: filter === k ? T.ink : 'transparent',
                color: filter === k ? '#fff' : T.ink2,
                border: filter === k ? 'none' : `1px solid ${T.hair}`,
                borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
                letterSpacing: '-0.005em',
              }}>{l}</button>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', fontSize: 11.5, color: T.muted, background: T.bgTint, borderRadius: 999 }}>
              {React.createElement(Ico.Search, { s: 12 })}
              <span style={{ opacity: 0.7 }}>Search calls</span>
            </div>
          </div>
        </div>

        <div style={{ maxHeight: 660, overflowY: 'auto' }}>
          {Object.entries(groups).map(([day, calls]) => (
            <div key={day}>
              <div style={{
                padding: '10px 20px 8px', fontSize: 10.5, color: T.mute2,
                letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600,
                background: 'rgba(248,250,253,0.6)', borderBottom: `1px solid ${T.hairSoft}`,
              }}>{day}</div>
              {calls.map(c => {
                const isSel = c.id === selected;
                const oc = outcomeColor(c.outcomeColor);
                return (
                  <button key={c.id} onClick={() => setSelected(c.id)} style={{
                    width: '100%', padding: '12px 20px', textAlign: 'left',
                    background: isSel ? T.blueTint1 : 'transparent',
                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    borderLeft: isSel ? `3px solid ${T.blueDeep}` : '3px solid transparent',
                    borderBottom: `1px solid ${T.hairSoft}`,
                    display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: 12, alignItems: 'center',
                  }}>
                    <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 11, color: T.muted }}>{c.time}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, letterSpacing: '-0.005em' }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: T.muted, marginTop: 1 }}>{c.client}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontSize: 10, fontWeight: 600, color: oc.fg, background: oc.bg,
                        padding: '3px 7px', borderRadius: 10, display: 'inline-block',
                        letterSpacing: '0.02em',
                      }}>{c.outcome}</div>
                      <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 10.5, color: T.mute2, marginTop: 3 }}>{c.duration}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — transcript + metadata */}
      <div style={{
        background: T.surface, borderRadius: T.rLg,
        boxShadow: T.shadowCard, border: `1px solid ${T.hairSoft}`,
        overflow: 'hidden',
      }}>
        {/* Transcript header */}
        <div style={{
          padding: '22px 30px 18px', borderBottom: `1px solid ${T.hairSoft}`,
          background: 'linear-gradient(180deg, rgba(232,243,251,0.6) 0%, transparent 100%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div style={{
              fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic',
              fontSize: 26, color: T.ink, letterSpacing: '-0.02em',
            }}>{sel.name}</div>
            <div style={{ fontSize: 12, color: T.muted }}>· {sel.client}</div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              <button style={iconBtn}>{React.createElement(Ico.Play, { s: 12 })} Listen</button>
              <button style={iconBtn}>Export</button>
              <button style={iconBtn}>Open in Analyser →</button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 10, fontSize: 11.5, color: T.muted }}>
            <span>{sel.date} · {sel.time}</span>
            <span>·</span>
            <span style={{ fontFamily: 'Geist Mono, ui-monospace' }}>{sel.duration}</span>
            <span>·</span>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              fontWeight: 600, color: outcomeColor(sel.outcomeColor).fg,
              background: outcomeColor(sel.outcomeColor).bg,
              padding: '3px 9px', borderRadius: 10, fontSize: 10.5, letterSpacing: '0.02em',
            }}>{sel.outcome}</span>
            {sel.sentiment != null && (
              <>
                <span>·</span>
                <span>
                  Sentiment{' '}
                  <span style={{ fontWeight: 600, color: sel.sentiment > 0.7 ? T.good : (sel.sentiment > 0.4 ? T.warn : T.bad) }}>
                    {Math.round(sel.sentiment * 100)}%
                  </span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Audio scrubber */}
        <div style={{
          padding: '14px 30px', borderBottom: `1px solid ${T.hairSoft}`,
          display: 'flex', alignItems: 'center', gap: 12, background: T.bgTint,
        }}>
          <button style={{
            width: 32, height: 32, borderRadius: 16, background: T.ink, color: '#fff',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{React.createElement(Ico.Play, { s: 12 })}</button>
          <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 11, color: T.muted }}>0:00</div>
          <div style={{ flex: 1, height: 4, background: T.hairSoft, borderRadius: 2, position: 'relative', overflow: 'hidden' }}>
            <div style={{ width: '28%', height: '100%', background: T.zoneGrad, borderRadius: 2 }}/>
          </div>
          <div style={{ fontFamily: 'Geist Mono, ui-monospace', fontSize: 11, color: T.muted }}>{sel.duration}</div>
          <button style={iconBtn}>1.0×</button>
        </div>

        {/* Transcript body — Hannah Fraunces italic, lead Geist */}
        <div style={{
          padding: '28px 40px', maxHeight: 560, overflowY: 'auto',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {script.map((line, i) => {
            if (line.who === 'outcome') {
              return (
                <div key={i} style={{
                  margin: '12px 0 0', padding: '12px 16px',
                  background: T.goodTint, borderRadius: T.rSm,
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{ color: T.good, display: 'flex' }}>{React.createElement(Ico.Check, { s: 14 })}</span>
                  <div style={{ fontSize: 12.5, color: T.good, fontWeight: 600, letterSpacing: '-0.005em' }}>
                    Outcome · {line.text}
                  </div>
                </div>
              );
            }
            const isHannah = line.who === 'H';
            return (
              <div key={i} style={{
                display: 'flex', gap: 14,
                alignItems: 'flex-start',
              }}>
                <div style={{ flexShrink: 0, width: 58, paddingTop: 3 }}>
                  <div style={{
                    fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isHannah ? T.blueDeep : T.mute2,
                  }}>{isHannah ? 'Hannah' : 'Lead'}</div>
                </div>
                <div style={{
                  flex: 1, maxWidth: 620,
                  fontFamily: isHannah ? 'Fraunces, Georgia, serif' : 'Geist, system-ui',
                  fontStyle: isHannah ? 'italic' : 'normal',
                  fontWeight: isHannah ? 500 : 400,
                  fontSize: isHannah ? 16 : 14.5,
                  lineHeight: 1.55, color: T.ink,
                  letterSpacing: '-0.005em',
                  textWrap: 'pretty',
                }}>
                  {line.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer actions */}
        <div style={{
          padding: '16px 30px', borderTop: `1px solid ${T.hairSoft}`,
          display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(248,250,253,0.5)',
        }}>
          <div style={{ fontSize: 11.5, color: T.muted, fontStyle: 'italic' }}>
            OpenClaw scanned this call — no learnings flagged.
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            <button style={iconBtn}>Flag for learning</button>
            <button style={iconBtn}>Create follow-up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const iconBtn = {
  padding: '6px 12px', background: 'transparent', color: T.ink2,
  border: `1px solid ${T.hair}`, borderRadius: 8, fontSize: 11.5, fontWeight: 500,
  fontFamily: 'inherit', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: 5,
};

window.HistoryTab = HistoryTab;
