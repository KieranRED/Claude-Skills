// Screen components (desktop)

const OpenClawCard = ({ title, body, onAccept, onDismiss }) => (
  <div style={{
    padding: 2, borderRadius: 10,
    background: 'linear-gradient(180deg,#46BBD8 0%,#288BC5 50%,#146AB9 100%)',
  }}>
    <div style={{ background: '#fff', borderRadius: 8, padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <div style={{
          width: 20, height: 20, borderRadius: 4,
          background: 'linear-gradient(135deg,#46BBD8,#146AB9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icons.Sparkles size={12} color="#fff"/>
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        background: 'linear-gradient(90deg,#46BBD8,#146AB9)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          OpenClaw proposes
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#9CA3AF' }}>2 minutes ago</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#0A0A0A', marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>{body}</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Button variant="primary" size="sm" onClick={onAccept}>Accept</Button>
        <Button variant="secondary" size="sm" onClick={onDismiss}>Dismiss</Button>
        <Button variant="tertiary" size="sm">Open full analysis</Button>
      </div>
    </div>
  </div>
);

const ChartSpark = ({ values, color = '#288BC5' }) => {
  const w = 320, h = 48;
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(' ');
  const areaPts = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polygon points={areaPts} fill={color} opacity="0.08"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
};

const Dashboard = () => (
  <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Dashboard</h1>
        <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>12 clients · 34 campaigns live · Hannah operational</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" size="md" icon={Icons.Calendar}>Last 7 days</Button>
        <Button variant="primary" size="md" icon={Icons.Arrow}>Push to ads</Button>
      </div>
    </div>

    {/* Metrics */}
    <div style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
      <MetricCard label="BOOKED TODAY" value="14" delta="+27% vs avg" tone="success"/>
      <MetricCard label="SHOW RATE" value="78%" delta="54 of 69 scheduled"/>
      <MetricCard label="SPEND (MTD)" value="$12,408" delta="$1,892 over pace" tone="danger"/>
      <MetricCard label="BLENDED CPA" value="$38" delta="−$4 vs target" tone="success"/>
    </div>

    {/* 2-col */}
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Chart */}
        <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, padding: 16, background: '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: '#6B7280', textTransform: 'uppercase',
                             letterSpacing: '0.08em', fontWeight: 500 }}>BOOKINGS · 14 DAYS</div>
              <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em',
                             fontVariantNumeric: 'tabular-nums', marginTop: 4 }}>162</div>
            </div>
            <StatusPill tone="success">On pace</StatusPill>
          </div>
          <ChartSpark values={[8,11,9,14,12,16,13,14,18,15,19,14,17,14]}/>
        </div>

        {/* Clients table */}
        <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid #E5E7EB',
                         display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Client health</div>
            <Button variant="tertiary" size="sm">View all</Button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                         padding: '8px 16px', borderBottom: '1px solid #E5E7EB',
                         background: '#FAFAFA', fontSize: 10, color: '#6B7280',
                         textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>
            <div>CLIENT</div><div>STATUS</div><div style={{textAlign:'right'}}>LEADS</div>
            <div style={{textAlign:'right'}}>CPA</div><div style={{textAlign:'right'}}>SHOW</div>
          </div>
          {[
            ['Acme Roofing','success','Live', 47, '$38', '72%'],
            ['Clearline Solar','success','Live', 31, '$51', '81%'],
            ['Brightpath HVAC','warning','Pacing off', 12, '$82', '64%'],
            ['Northgate Dental','success','Live', 28, '$44', '77%'],
            ['Summit Fitness','danger','Paused', 0, '—', '—'],
          ].map((r, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
              padding: '10px 16px', borderBottom: '1px solid #F3F4F6',
              fontSize: 13, alignItems: 'center', fontVariantNumeric: 'tabular-nums',
            }}>
              <div style={{ fontWeight: 500 }}>{r[0]}</div>
              <div><StatusPill tone={r[1]}>{r[2]}</StatusPill></div>
              <div style={{ textAlign: 'right' }}>{r[3]}</div>
              <div style={{ textAlign: 'right' }}>{r[4]}</div>
              <div style={{ textAlign: 'right' }}>{r[5]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <OpenClawCard
          title="Raise Acme daily budget to $280"
          body={<>CPA is $12 under target and you're 18% leads short this week. Acme's historical pacing shows Tuesday–Thursday drives 60% of bookings. Proposed change is reversible.</>}/>

        <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, padding: 16, background: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <img src="../../assets/waveform.svg" width="28" height="14" alt=""/>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Hannah · live</div>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#10B981', fontWeight: 500 }}>● Active</span>
          </div>
          <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 8 }}>Currently on call with 3 leads across 2 clients.</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div style={{ background: '#FAFAFA', borderRadius: 6, padding: 10 }}>
              <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                             letterSpacing: '0.08em' }}>CALLS TODAY</div>
              <div style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>42</div>
            </div>
            <div style={{ background: '#FAFAFA', borderRadius: 6, padding: 10 }}>
              <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                             letterSpacing: '0.08em' }}>CONNECT RATE</div>
              <div style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>64%</div>
            </div>
          </div>
          <Button variant="secondary" size="sm" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>
            Open Hannah console
          </Button>
        </div>

        <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, padding: 16, background: '#fff' }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Pending approvals</div>
          {[
            ['Spring Roof Inspection v3','Clearline','creative'],
            ['Hook: "Your roof is costing you"','Acme','copy'],
            ['Territory map update','Northgate','territory'],
          ].map((r, i) => (
            <div key={i} style={{ padding: '8px 0', borderTop: i ? '1px solid #F3F4F6' : 'none',
                                   display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{r[0]}</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>{r[1]} · {r[2]}</div>
              </div>
              <Button variant="tertiary" size="sm">Review</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { Dashboard, OpenClawCard, ChartSpark });
