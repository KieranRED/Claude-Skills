// Client portal — single file with both screens

const ClientNav = ({ route, setRoute }) => (
  <aside style={{
    width: 220, background: '#fff', borderRight: '1px solid #E5E7EB', height: '100vh',
    display: 'flex', flexDirection: 'column', position: 'sticky', top: 0,
  }}>
    <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB',
                   display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, borderRadius: 6, background: '#288BC5',
                     color: '#fff', fontSize: 12, fontWeight: 600,
                     display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AC</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Acme Roofing</div>
        <div style={{ fontSize: 10, color: '#6B7280' }}>Client portal</div>
      </div>
    </div>
    <nav style={{ flex: 1, padding: 8 }}>
      {[
        ['overview','Overview', Icons.Dashboard],
        ['leads','Leads', Icons.Users, 47],
        ['pipeline','Pipeline', Icons.TrendingUp],
        ['bookings','Bookings', Icons.Calendar, 14],
        ['calls','Calls', Icons.Phone],
        ['creative','Creative', Icons.Megaphone, 2],
        ['billing','Billing', Icons.DollarSign],
      ].map(([k, l, I, b]) => {
        const a = route === k;
        return (
          <div key={k} onClick={() => setRoute(k)} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '8px 12px', borderRadius: 6, margin: '1px 0',
            fontSize: 13, fontWeight: a ? 500 : 400,
            color: a ? '#288BC5' : '#374151',
            background: a ? '#EFF8FD' : 'transparent', cursor: 'pointer',
          }}>
            <I size={16} color={a ? '#288BC5' : '#6B7280'}/>
            <span style={{ flex: 1 }}>{l}</span>
            {b && <span style={{
              fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 999,
              background: a ? '#288BC5' : '#E5E7EB', color: a ? '#fff' : '#6B7280',
            }}>{b}</span>}
          </div>
        );
      })}
    </nav>
    <div style={{ padding: 10, borderTop: '1px solid #E5E7EB',
                   display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#288BC5',
                     color: '#fff', fontSize: 11, fontWeight: 600,
                     display: 'flex', alignItems: 'center', justifyContent: 'center' }}>BW</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 500 }}>Ben Whitaker</div>
        <div style={{ fontSize: 10, color: '#6B7280' }}>Client owner</div>
      </div>
    </div>
  </aside>
);

const ClientOverview = () => (
  <div style={{ padding: 24, maxWidth: 1200 }}>
    <div style={{ marginBottom: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, letterSpacing: '-0.02em' }}>This week</h1>
      <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>April 13 — April 19 · compared to last week</div>
    </div>

    <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
      <MetricCard label="NEW LEADS" value="47" delta="+12 vs last week" tone="success"/>
      <MetricCard label="BOOKED" value="14" delta="+3 vs last week" tone="success"/>
      <MetricCard label="SHOWED UP" value="9" delta="64% show rate"/>
      <MetricCard label="COST PER LEAD" value="$38" delta="−$4 vs last week" tone="success"/>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
      <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid #E5E7EB',
                       display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Pipeline · this week</div>
          <Button variant="tertiary" size="sm">View all</Button>
        </div>
        <div style={{ padding: 16 }}>
          {[
            ['New', 47, '#DCEFFB', '#288BC5'],
            ['Contacted', 32, '#FEF3C7', '#B45309'],
            ['Scheduled', 8, '#DBEAFE', '#1D4ED8'],
            ['Booked', 14, '#D1FAE5', '#047857'],
            ['Won', 6, '#D1FAE5', '#047857'],
          ].map(([l, v, bg, fg], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 90, fontSize: 12, color: '#6B7280' }}>{l}</div>
              <div style={{ flex: 1, height: 24, background: '#F5F5F5', borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
                <div style={{ width: `${(v / 47) * 100}%`, height: '100%', background: bg,
                               display: 'flex', alignItems: 'center', paddingLeft: 10, color: fg,
                               fontSize: 12, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <img src="../../assets/waveform.svg" width="24" height="12" alt=""/>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Hannah this week</div>
        </div>
        <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 12 }}>Your AI appointment setter is running.</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div style={{ background: '#FAFAFA', borderRadius: 6, padding: 10 }}>
            <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                           letterSpacing: '0.08em' }}>CALLS MADE</div>
            <div style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>168</div>
          </div>
          <div style={{ background: '#FAFAFA', borderRadius: 6, padding: 10 }}>
            <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                           letterSpacing: '0.08em' }}>BOOKED</div>
            <div style={{ fontSize: 18, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>14</div>
          </div>
        </div>
      </div>
    </div>

    <div style={{ marginTop: 16, border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff' }}>
      <div style={{ padding: '14px 16px', borderBottom: '1px solid #E5E7EB', fontSize: 14, fontWeight: 600 }}>
        Upcoming bookings
      </div>
      {[
        ['Jamie Whitfield','Thu Apr 23 · 2:00 PM','Spring roof inspection','success'],
        ['Sarah Martinez','Fri Apr 24 · 10:00 AM','Spring roof inspection','success'],
        ['Priya Shah','Fri Apr 24 · 3:30 PM','Gutter replacement quote','success'],
      ].map((r, i) => (
        <div key={i} style={{
          padding: '12px 16px', borderTop: i ? '1px solid #F3F4F6' : 'none',
          display: 'flex', alignItems: 'center', gap: 12, fontSize: 13,
        }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#288BC5',
                         color: '#fff', fontSize: 11, fontWeight: 600,
                         display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {r[0].split(' ').map(w => w[0]).join('')}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500 }}>{r[0]}</div>
            <div style={{ fontSize: 11, color: '#6B7280' }}>{r[1]} · {r[2]}</div>
          </div>
          <StatusPill tone={r[3]}>Booked</StatusPill>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { ClientNav, ClientOverview });
