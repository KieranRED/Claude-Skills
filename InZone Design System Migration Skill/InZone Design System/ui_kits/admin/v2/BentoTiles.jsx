// BentoTiles — the supporting cards around the Hannah hero

// Creative approvals inbox — 4th KPI mentioned 8 pending
const APPROVALS = [
  { client: 'Apex Roofing', title: 'Summer storm damage — Hook v3', type: 'video', thumb: '#2563EB', submitted: '12m ago', by: 'Marcus L.' },
  { client: 'Meridian HVAC', title: 'Free tune-up offer — 30s spot', type: 'video', thumb: '#059669', submitted: '28m ago', by: 'Editor #4' },
  { client: 'Solar Bay', title: 'Winter rebate — static carousel', type: 'image', thumb: '#DC2626', submitted: '1h ago', by: 'Sofia G.' },
  { client: 'Apex Roofing', title: 'Landing page: /hail-damage-v4', type: 'page', thumb: '#7C3AED', submitted: '2h ago', by: 'Puck' },
];

const ApprovalsCard = () => (
  <div style={cardStyle()}>
    <CardHeader title="Pending approvals" count={8} action="View inbox"/>
    <div>
      {APPROVALS.map((a, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
          borderBottom: i < APPROVALS.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
          cursor: 'pointer',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 7, background: a.thumb,
            flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', position: 'relative',
          }}>
            {a.type === 'video' && <I.Play s={14}/>}
            {a.type === 'image' && <I.File s={14}/>}
            {a.type === 'page' && <I.Globe s={14}/>}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: C.text, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.title}</div>
            <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>
              <span style={{ color: C.text2, fontWeight: 500 }}>{a.client}</span>
              <span> · {a.by} · {a.submitted}</span>
            </div>
          </div>
          <button style={{ fontSize: 10.5, fontWeight: 600, color: C.text, background: C.surface, border: `1px solid ${C.borderSoft}`, borderRadius: 5, padding: '4px 8px', cursor: 'pointer', fontFamily: 'inherit' }}>Open</button>
        </div>
      ))}
    </div>
    <div style={{ padding: '8px 14px 10px', borderTop: `1px solid ${C.borderSoft}` }}>
      <div style={{ fontSize: 10.5, color: C.muted }}>+ 4 more pending</div>
    </div>
  </div>
);

// ClientHealth — 14 clients with traffic light + mini spark
const CLIENTS = [
  { name: 'Apex Roofing',        status: 'good',    mrr: '$42,000', delta: +12, spark: [30,31,33,35,37,39,40,42], owner: 'KR' },
  { name: 'Meridian HVAC',       status: 'good',    mrr: '$28,500', delta: +8,  spark: [22,23,24,25,26,26,27,28.5], owner: 'JS' },
  { name: 'Solar Bay Energy',    status: 'watch',   mrr: '$35,200', delta: -3,  spark: [38,37,37,36,36,35,35,35.2], owner: 'KR' },
  { name: 'NorthStar Plumbing',  status: 'good',    mrr: '$19,800', delta: +5,  spark: [16,16.5,17,17.5,18,18.5,19,19.8], owner: 'AM' },
  { name: 'BlueFin Pools',       status: 'risk',    mrr: '$12,400', delta: -18, spark: [22,20,19,17,15,14,13,12.4], owner: 'JS' },
  { name: 'Cedar Creek Dental',  status: 'good',    mrr: '$8,900',  delta: +4,  spark: [6,6.5,7,7.5,8,8.3,8.6,8.9], owner: 'AM' },
  { name: 'Ironwood Construction', status: 'watch', mrr: '$22,100', delta: -1,  spark: [23,23,22.5,22.5,22,22,22,22.1], owner: 'KR' },
];

const statusMeta = {
  good:  { color: C.success, label: 'Healthy' },
  watch: { color: C.warn,    label: 'Watch' },
  risk:  { color: C.danger,  label: 'At risk' },
};

const ClientHealthCard = () => (
  <div style={cardStyle()}>
    <CardHeader title="Client health" subtitle="14 active clients · $312k MRR" action="View all"/>
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '14px 1fr 90px 60px 90px 30px', gap: 10, padding: '6px 14px 8px', borderBottom: `1px solid ${C.borderSoft}`, fontSize: 10, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        <span/><span>Client</span><span>MRR</span><span>Δ</span><span>Trend</span><span/>
      </div>
      {CLIENTS.map((c, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '14px 1fr 90px 60px 90px 30px', gap: 10,
          alignItems: 'center', padding: '9px 14px',
          borderBottom: i < CLIENTS.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
        }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: statusMeta[c.status].color, boxShadow: `0 0 0 3px ${statusMeta[c.status].color}22` }} title={statusMeta[c.status].label}/>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{c.name}</div>
            <div style={{ fontSize: 10.5, color: C.muted }}>Owner · {c.owner}</div>
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, fontFamily: 'Geist, system-ui' }}>{c.mrr}</div>
          <div style={{ fontSize: 11, fontWeight: 600, color: c.delta >= 0 ? C.success : C.danger, display: 'flex', alignItems: 'center', gap: 2 }}>
            {c.delta >= 0 ? <I.ArrowUp s={10}/> : <I.ArrowDown s={10}/>}
            {Math.abs(c.delta)}%
          </div>
          <SparkLine data={c.spark} color={c.delta >= 0 ? C.success : C.danger} height={22}/>
          <button style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', padding: 4, display: 'flex', justifySelf: 'end' }}><I.More s={14}/></button>
        </div>
      ))}
    </div>
  </div>
);

// Revenue tile — the 30d agency-wide number, with stacked area of sources
const RevenueCard = () => {
  const days = 30;
  const meta = Array.from({length:days}, (_,i)=> 200 + i*8 + Math.sin(i*0.5)*30);
  const google = Array.from({length:days}, (_,i)=> 140 + i*5 + Math.cos(i*0.4)*20);
  const hannah = Array.from({length:days}, (_,i)=> 80 + i*4 + Math.sin(i*0.7)*15);
  const w = 460, h = 120, pad = 4;
  const max = Math.max(...meta.map((v,i)=> v + google[i] + hannah[i]));
  const step = (w - pad*2) / (days - 1);
  const pathFor = (arr, offset) => {
    const pts = arr.map((v, i) => [pad + i*step, h - pad - ((v + (offset?offset[i]:0)) / max) * (h - pad*2)]);
    const base = (offset || Array(days).fill(0)).map((v, i) => [pad + i*step, h - pad - (v / max) * (h - pad*2)]);
    const up = pts.map((p,i)=> (i===0?'M':'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    const down = base.slice().reverse().map(p=> 'L' + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    return up + ' ' + down + ' Z';
  };
  const sumMG = meta.map((v,i)=> v + google[i]);
  const sumMGH = sumMG.map((v,i)=> v + hannah[i]);
  return (
    <div style={cardStyle()}>
      <CardHeader title="Revenue attributed" subtitle="Last 30 days · by source" action="Breakdown"/>
      <div style={{ padding: '14px 16px 8px', display: 'flex', gap: 18, alignItems: 'baseline' }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 600, color: C.text, fontFamily: 'Geist, system-ui', letterSpacing: '-0.02em', lineHeight: 1 }}>$487,210</div>
          <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>
            <span style={{ color: C.success, fontWeight: 600 }}>+14.2%</span> vs previous 30d
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, fontSize: 10.5 }}>
          <Legend color={C.blueLight} label="Meta" value="$201k"/>
          <Legend color={C.blue} label="Google" value="$178k"/>
          <Legend color={C.blueDark} label="Hannah" value="$108k"/>
        </div>
      </div>
      <div style={{ padding: '0 10px 14px' }}>
        <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
          <path d={pathFor(sumMGH, sumMG)} fill={C.blueDark} opacity="0.85"/>
          <path d={pathFor(sumMG, meta)} fill={C.blue} opacity="0.85"/>
          <path d={pathFor(meta)} fill={C.blueLight} opacity="0.85"/>
        </svg>
      </div>
    </div>
  );
};

const Legend = ({ color, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
    <span style={{ width: 8, height: 8, borderRadius: 2, background: color }}/>
    <span style={{ color: C.muted }}>{label}</span>
    <span style={{ color: C.text, fontWeight: 600 }}>{value}</span>
  </div>
);

// ActivityFeed — single narrow column for the right rail
const ACTIVITY = [
  { time: '14:32', type: 'booked',   who: 'Hannah',      what: 'booked a demo for', target: 'Meridian HVAC', meta: 'Lead #4821 · Hot' },
  { time: '14:28', type: 'approved', who: 'Kieran',      what: 'approved creative',  target: 'Apex — Hook v3', meta: 'Meta · 3 variants' },
  { time: '14:19', type: 'alert',    who: 'System',      what: 'flagged fatigue on', target: 'Solar Bay — Winter set', meta: 'CTR ↓ 42% in 7d' },
  { time: '14:05', type: 'openclaw', who: 'OpenClaw',    what: 'proposed prompt change for', target: 'HVAC objections', meta: 'Expected +6.4% bookings' },
  { time: '13:58', type: 'paid',     who: 'System',      what: 'processed commission', target: 'Sofia G. — $2,140', meta: 'April close · auto' },
  { time: '13:41', type: 'job',      who: 'Editor #4',   what: 'delivered 30s cut for', target: 'Meridian — Free tune-up', meta: 'Awaiting review' },
  { time: '13:22', type: 'booked',   who: 'Hannah',      what: 'booked a demo for', target: 'NorthStar Plumbing', meta: 'Lead #4818 · Warm' },
  { time: '13:08', type: 'lead',     who: 'Meta ad',     what: 'captured new lead for', target: 'Apex Roofing', meta: '/hail-damage-v3' },
];

const typeIcon = {
  booked:   { icon: 'Calendar',  color: C.success },
  approved: { icon: 'CheckSquare', color: C.blue },
  alert:    { icon: 'Bell',      color: C.warn },
  openclaw: { icon: 'Sparkles',  color: C.blue },
  paid:     { icon: 'Banknote',  color: C.success },
  job:      { icon: 'Video',     color: C.info },
  lead:     { icon: 'UserCheck', color: C.blue },
};

const ActivityFeed = () => (
  <div style={{ ...cardStyle(), display: 'flex', flexDirection: 'column' }}>
    <CardHeader title="Activity" subtitle="Across all clients" action="Filter"/>
    <div style={{ flex: 1, overflow: 'hidden' }}>
      {ACTIVITY.map((a, i) => {
        const m = typeIcon[a.type];
        return (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 14px', borderBottom: i < ACTIVITY.length - 1 ? `1px solid ${C.borderSoft}` : 'none', position: 'relative' }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: m.color + '15', color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {React.createElement(I[m.icon], { s: 12 })}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11.5, color: C.text2, lineHeight: 1.4 }}>
                <span style={{ fontWeight: 600, color: C.text }}>{a.who}</span>{' '}{a.what}{' '}
                <span style={{ fontWeight: 600, color: C.text }}>{a.target}</span>
              </div>
              <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'Geist Mono, ui-monospace' }}>{a.time}</span>
                <span>·</span>
                <span>{a.meta}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

// Shared helpers
const cardStyle = () => ({
  background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12,
  overflow: 'hidden',
});

const CardHeader = ({ title, subtitle, count, action }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '12px 14px 10px', borderBottom: `1px solid ${C.borderSoft}`,
  }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text, letterSpacing: '-0.005em', display: 'flex', alignItems: 'center', gap: 6 }}>
        {title}
        {count != null && <span style={{ fontSize: 10, fontWeight: 600, color: C.blue, background: C.blueSoft2, padding: '1px 6px', borderRadius: 10 }}>{count}</span>}
      </div>
      {subtitle && <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>{subtitle}</div>}
    </div>
    {action && (
      <button style={{ fontSize: 11, fontWeight: 500, color: C.muted, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: 3, fontFamily: 'inherit' }}>
        {action} <I.Arrow s={11}/>
      </button>
    )}
  </div>
);

Object.assign(window, { ApprovalsCard, ClientHealthCard, RevenueCard, ActivityFeed });
