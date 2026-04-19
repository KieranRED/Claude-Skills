// InZone Admin — Mobile counterparts

const MobileHeader = ({ title, onBack, right }) => (
  <header style={{
    height: 56, background: '#fff', borderBottom: '1px solid #E5E7EB',
    display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8,
    position: 'sticky', top: 0, zIndex: 10,
  }}>
    {onBack ? (
      <button onClick={onBack} style={{ border: 'none', background: 'transparent', padding: 8, cursor: 'pointer' }}>
        <Icons.ArrowLeft size={20} color="#0A0A0A"/>
      </button>
    ) : (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 8 }}>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' }}>
          <span style={{ color: '#0A0A0A' }}>In</span>
          <span style={{
            background: 'linear-gradient(180deg,#46BBD8,#288BC5,#146AB9)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>Zone</span>
        </span>
      </div>
    )}
    <div style={{ flex: 1, fontSize: 15, fontWeight: 600, textAlign: onBack ? 'left' : 'center',
                   marginLeft: onBack ? 4 : 0 }}>
      {title}
    </div>
    {right || (
      <div style={{ display: 'flex', gap: 4 }}>
        <button style={{ border: 'none', background: 'transparent', padding: 8, cursor: 'pointer', position: 'relative' }}>
          <Icons.Bell size={18} color="#374151"/>
          <div style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6,
                         borderRadius: '50%', background: '#EF4444' }}/>
        </button>
      </div>
    )}
  </header>
);

const BottomTabBar = ({ tab, setTab }) => {
  const items = [
    ['dashboard','Home', Icons.Dashboard],
    ['ads','Ads', Icons.Megaphone],
    ['hannah','Hannah', Icons.Mic, true],
    ['leads','Leads', Icons.Users],
    ['more','More', Icons.MoreH],
  ];
  return (
    <nav style={{
      height: 64, background: '#fff', borderTop: '1px solid #E5E7EB',
      display: 'flex', alignItems: 'stretch',
      position: 'sticky', bottom: 0, paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {items.map(([key, label, I, primary]) => {
        const active = tab === key;
        return (
          <div key={key} onClick={() => setTab(key)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 3, cursor: 'pointer',
          }}>
            {primary ? (
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(180deg,#46BBD8,#288BC5,#146AB9)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(40,139,197,0.3)',
              }}>
                <I size={18} color="#fff"/>
              </div>
            ) : (
              <I size={20} color={active ? '#288BC5' : '#9CA3AF'}/>
            )}
            <div style={{ fontSize: 10, fontWeight: active ? 600 : 500,
                           color: active ? '#288BC5' : '#6B7280' }}>{label}</div>
          </div>
        );
      })}
    </nav>
  );
};

// ---------- Mobile Dashboard ----------
const MobileDashboard = () => (
  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
    {/* Hero metric */}
    <div style={{
      padding: 20, borderRadius: 12,
      background: 'linear-gradient(135deg,#46BBD8 0%,#288BC5 50%,#146AB9 100%)',
      color: '#fff',
    }}>
      <div style={{ fontSize: 11, opacity: 0.85, textTransform: 'uppercase',
                     letterSpacing: '0.08em', fontWeight: 500 }}>BOOKED TODAY</div>
      <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.02em',
                     fontVariantNumeric: 'tabular-nums', lineHeight: 1, marginTop: 6 }}>14</div>
      <div style={{ fontSize: 13, marginTop: 4, opacity: 0.9 }}>+27% vs your daily average</div>
    </div>

    {/* Metric grid (2x2) */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <MetricCard label="SHOW RATE" value="78%" delta="54 of 69"/>
      <MetricCard label="SPEND MTD" value="$12.4k" delta="Over pace" tone="danger"/>
      <MetricCard label="CPA" value="$38" delta="−$4 target" tone="success"/>
      <MetricCard label="HANNAH" value="42" delta="calls today"/>
    </div>

    {/* OpenClaw proposal */}
    <OpenClawCard
      title="Raise Acme budget to $280"
      body="CPA is $12 under target and you're 18% leads short this week."/>

    {/* Pending approvals */}
    <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid #E5E7EB',
                     display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Needs your review</div>
        <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 7px', borderRadius: 4,
                        background: '#FEF3C7', color: '#B45309' }}>3</span>
      </div>
      {[
        ['Spring Roof Inspection v3','Clearline · creative'],
        ['Hook: "Your roof is costing you"','Acme · copy'],
        ['Territory map update','Northgate · territory'],
      ].map((r, i) => (
        <div key={i} style={{
          padding: '12px 14px', borderTop: i ? '1px solid #F3F4F6' : 'none',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{r[0]}</div>
            <div style={{ fontSize: 11, color: '#6B7280' }}>{r[1]}</div>
          </div>
          <Icons.ChevronRight size={16} color="#9CA3AF"/>
        </div>
      ))}
    </div>

    {/* Clients */}
    <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid #E5E7EB', fontSize: 14, fontWeight: 600 }}>
        Client health
      </div>
      {[
        ['Acme Roofing','success','Live', 47, '$38'],
        ['Clearline Solar','success','Live', 31, '$51'],
        ['Brightpath HVAC','warning','Pacing off', 12, '$82'],
      ].map((r, i) => (
        <div key={i} style={{
          padding: '12px 14px', borderTop: i ? '1px solid #F3F4F6' : 'none',
          display: 'flex', alignItems: 'center', gap: 10, fontVariantNumeric: 'tabular-nums',
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: '#288BC5',
                         color: '#fff', fontSize: 11, fontWeight: 600,
                         display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {r[0].split(' ').map(w => w[0]).join('').slice(0,2)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{r[0]}</div>
            <StatusPill tone={r[1]}>{r[2]}</StatusPill>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{r[3]}</div>
            <div style={{ fontSize: 11, color: '#6B7280' }}>{r[4]} CPA</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ---------- Mobile Hannah ----------
const MobileHannah = () => {
  const tabs = ['Overview','History','Analytics','More'];
  const [t, setT] = React.useState('Overview');
  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{
        padding: 16, borderRadius: 12, background: '#fff',
        border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <img src="../../assets/waveform.svg" width="56" height="28" alt=""/>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Hannah</div>
            <StatusPill tone="success">Active</StatusPill>
          </div>
          <div style={{ fontSize: 12, color: '#6B7280' }}>3 calls in progress</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <MetricCard label="CALLS TODAY" value="42" delta="+8 vs yesterday" tone="success"/>
        <MetricCard label="CONNECT" value="64%" delta="27 of 42"/>
        <MetricCard label="BOOKED" value="14" tone="success"/>
        <MetricCard label="HANDLE" value="3:42"/>
      </div>

      <div style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
        {tabs.map(x => (
          <div key={x} onClick={() => setT(x)} style={{
            padding: '6px 12px', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
            borderRadius: 999, border: t === x ? '1px solid #288BC5' : '1px solid #E5E7EB',
            color: t === x ? '#288BC5' : '#6B7280',
            background: t === x ? '#EFF8FD' : '#fff',
          }}>{x}</div>
        ))}
      </div>

      <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid #E5E7EB',
                       display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444' }}/>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Live calls</div>
          <span style={{ fontSize: 11, color: '#6B7280' }}>3</span>
        </div>
        {[
          ['Jamie Whitfield','Acme Roofing','2:14','success'],
          ['Sarah Martinez','Clearline','0:48','info'],
          ['David Kim','Acme Roofing','4:02','success'],
        ].map((r, i) => (
          <div key={i} style={{
            padding: '12px 14px', borderTop: i ? '1px solid #F3F4F6' : 'none',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <img src="../../assets/waveform.svg" width="20" height="10" alt=""/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{r[0]}</div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>{r[1]}</div>
            </div>
            <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 12,
                           fontVariantNumeric: 'tabular-nums' }}>{r[2]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------- Mobile Leads ----------
const MobileLeads = () => (
  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 4 }}>
      {['All 47','Booked 14','Scheduled 8','No-show 5','Failed 2'].map((x, i) => (
        <div key={i} style={{
          padding: '6px 12px', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
          borderRadius: 999, border: i === 0 ? '1px solid #288BC5' : '1px solid #E5E7EB',
          color: i === 0 ? '#288BC5' : '#6B7280',
          background: i === 0 ? '#EFF8FD' : '#fff',
        }}>{x}</div>
      ))}
    </div>
    {[
      ['Jamie Whitfield','+1 (415) 555-0192','success','Booked','Acme — Spring','14:23'],
      ['Marcus Chen','+1 (212) 555-0318','warning','No-show','Acme — Spring','11:05'],
      ['Priya Shah','+1 (628) 555-0447','info','Scheduled','Clearline','09:47'],
      ['David Kim','+1 (917) 555-0291','success','Booked','Acme — Spring','09:12'],
      ['Thomas Ryan','+1 (646) 555-0739','danger','Failed','Brightpath','08:02'],
    ].map((r, i) => (
      <div key={i} style={{
        padding: 14, border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff',
        display: 'flex', gap: 12, alignItems: 'center',
      }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#288BC5',
                       color: '#fff', fontSize: 13, fontWeight: 600,
                       display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {r[0].split(' ').map(w => w[0]).join('')}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{r[0]}</div>
          <div style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Geist Mono, monospace',
                         whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r[1]}</div>
          <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{r[4]} · {r[5]}</div>
        </div>
        <StatusPill tone={r[2]}>{r[3]}</StatusPill>
      </div>
    ))}
  </div>
);

const MobileAds = () => (
  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
    {[
      ['Spring Roof — Prospecting','success','Live','$4,240','68','$62',74],
      ['Spring Roof — Retargeting','success','Live','$1,120','22','$51',58],
      ['Warm Winter Tune-up','warning','Pacing off','$820','8','$102',34],
      ['Hook test','info','Pending review','$0','—','—',0],
    ].map((r, i) => (
      <div key={i} style={{ padding: 14, border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{r[0]}</div>
            <div style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Geist Mono, monospace' }}>Meta · Advantage+</div>
          </div>
          <StatusPill tone={r[1]}>{r[2]}</StatusPill>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, fontVariantNumeric: 'tabular-nums' }}>
          <div><div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>SPEND</div><div style={{ fontSize: 15, fontWeight: 600 }}>{r[3]}</div></div>
          <div><div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>LEADS</div><div style={{ fontSize: 15, fontWeight: 600 }}>{r[4]}</div></div>
          <div><div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>CPA</div><div style={{ fontSize: 15, fontWeight: 600 }}>{r[5]}</div></div>
        </div>
        {r[6] > 0 && (
          <div style={{ height: 4, background: '#F0F0F0', borderRadius: 2, marginTop: 10, overflow: 'hidden' }}>
            <div style={{ width: `${r[6]}%`, height: '100%', background: r[6] > 60 ? '#10B981' : '#F59E0B' }}/>
          </div>
        )}
      </div>
    ))}
  </div>
);

Object.assign(window, { MobileHeader, BottomTabBar, MobileDashboard, MobileHannah, MobileLeads, MobileAds });
