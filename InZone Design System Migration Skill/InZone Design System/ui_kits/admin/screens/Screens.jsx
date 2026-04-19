// Ads Manager + Hannah console + Leads + Creative Approval

const AdsManager = () => {
  const [filter, setFilter] = React.useState('All');
  return (
    <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Ads manager</h1>
          <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>Acme Roofing · 3 active campaigns</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" icon={Icons.Filter}>Filters</Button>
          <Button variant="primary" icon={Icons.Arrow}>New campaign</Button>
        </div>
      </div>

      <div style={{ display: 'inline-flex', background: '#F5F5F5', padding: 3, borderRadius: 6, marginBottom: 16 }}>
        {['All','Live','Paused','Pending review','Archived'].map(t => (
          <div key={t} onClick={() => setFilter(t)} style={{
            padding: '6px 12px', fontSize: 12, fontWeight: 500, borderRadius: 4, cursor: 'pointer',
            background: filter === t ? '#fff' : 'transparent',
            color: filter === t ? '#0A0A0A' : '#6B7280',
            boxShadow: filter === t ? '0 1px 2px rgba(10,14,23,0.05)' : 'none',
          }}>{t}</div>
        ))}
      </div>

      <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 1fr 1fr 40px',
                       padding: '10px 16px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA',
                       fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                       letterSpacing: '0.08em', fontWeight: 500 }}>
          <div>CAMPAIGN</div><div>STATUS</div>
          <div style={{ textAlign: 'right' }}>SPEND</div>
          <div style={{ textAlign: 'right' }}>LEADS</div>
          <div style={{ textAlign: 'right' }}>CPA</div>
          <div style={{ textAlign: 'right' }}>PACING</div>
          <div/>
        </div>
        {[
          ['Spring Roof — Prospecting','success','Live','$4,240','68','$62','74%'],
          ['Spring Roof — Retargeting','success','Live','$1,120','22','$51','58%'],
          ['Warm Winter Tune-up','warning','Pacing off','$820','8','$102','34%'],
          ['Hook test — "Your roof"','info','Pending review','$0','—','—','—'],
          ['Referral program','neutral','Paused','$2,100','41','$51','—'],
        ].map((r, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 1fr 1fr 40px',
            padding: '12px 16px', borderBottom: '1px solid #F3F4F6',
            fontSize: 13, alignItems: 'center', fontVariantNumeric: 'tabular-nums',
          }}>
            <div>
              <div style={{ fontWeight: 500 }}>{r[0]}</div>
              <div style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Geist Mono, monospace' }}>
                camp_9A3{i}F2 · Meta · Advantage+
              </div>
            </div>
            <div><StatusPill tone={r[1]}>{r[2]}</StatusPill></div>
            <div style={{ textAlign: 'right' }}>{r[3]}</div>
            <div style={{ textAlign: 'right' }}>{r[4]}</div>
            <div style={{ textAlign: 'right' }}>{r[5]}</div>
            <div style={{ textAlign: 'right' }}>
              {r[6] !== '—' ? (
                <div style={{ display: 'inline-block', width: 60, height: 4, background: '#F0F0F0', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: r[6], height: '100%', background: parseInt(r[6]) > 60 ? '#10B981' : '#F59E0B' }}/>
                </div>
              ) : '—'}
            </div>
            <div style={{ textAlign: 'right' }}><Icons.MoreH size={16} color="#6B7280"/></div>
          </div>
        ))}
      </div>
    </div>
  );
};

const HannahConsole = () => {
  const tabs = ['Overview','History','Assistants','Tools','Schedule','Analytics'];
  const [tab, setTab] = React.useState('Overview');
  return (
    <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
            <img src="../../assets/waveform.svg" width="40" height="20" alt=""/>
            <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Hannah</h1>
            <StatusPill tone="success">Active</StatusPill>
          </div>
          <div style={{ fontSize: 13, color: '#6B7280' }}>Vapi · 3 assistants · 42 calls today · 64% connect rate</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" icon={Icons.Pause}>Pause all</Button>
          <Button variant="primary" icon={Icons.Mic}>Run Hannah</Button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #E5E7EB', display: 'flex', gap: 4, marginBottom: 20 }}>
        {tabs.map(t => (
          <div key={t} onClick={() => setTab(t)} style={{
            padding: '10px 14px', fontSize: 13, fontWeight: tab === t ? 500 : 400,
            color: tab === t ? '#288BC5' : '#6B7280',
            borderBottom: tab === t ? '2px solid #288BC5' : '2px solid transparent',
            marginBottom: -1, cursor: 'pointer',
          }}>{t}</div>
        ))}
      </div>

      {tab === 'Overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <MetricCard label="CALLS TODAY" value="42" delta="+8 vs yesterday" tone="success"/>
              <MetricCard label="CONNECT RATE" value="64%" delta="27 of 42"/>
              <MetricCard label="BOOKED" value="14" delta="$168 avg cost" tone="success"/>
              <MetricCard label="AVG HANDLE" value="3:42" delta="−0:18 vs target" tone="success"/>
            </div>

            {/* Live calls */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', overflow: 'hidden' }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid #E5E7EB',
                             display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444',
                                 animation: 'pulse 1.5s ease-in-out infinite' }}/>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Live calls</div>
                  <span style={{ fontSize: 12, color: '#6B7280' }}>3 in progress</span>
                </div>
              </div>
              {[
                ['Jamie Whitfield','Acme Roofing','2:14','On pitch','success'],
                ['Sarah Martinez','Clearline','0:48','Discovery','info'],
                ['David Kim','Acme Roofing','4:02','Booking','success'],
              ].map((r, i) => (
                <div key={i} style={{
                  padding: '12px 16px', borderBottom: i < 2 ? '1px solid #F3F4F6' : 'none',
                  display: 'flex', alignItems: 'center', gap: 12, fontSize: 13,
                }}>
                  <img src="../../assets/waveform.svg" width="24" height="12" alt=""/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{r[0]}</div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>{r[1]}</div>
                  </div>
                  <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 12,
                                  color: '#0A0A0A', fontVariantNumeric: 'tabular-nums' }}>{r[2]}</div>
                  <StatusPill tone={r[4]} dot={false}>{r[3]}</StatusPill>
                  <Button variant="ghost" size="sm">Listen</Button>
                </div>
              ))}
            </div>

            {/* Recent transcripts */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Recent transcript · Marcus Chen</div>
              <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 12, lineHeight: 1.7 }}>
                <div><span style={{ color: '#288BC5' }}>[14:22:04]</span> <span style={{ color: '#6B7280' }}>Hannah:</span> Hi Marcus, this is Hannah calling from Acme Roofing. You inquired about a spring roof inspection.</div>
                <div><span style={{ color: '#288BC5' }}>[14:22:11]</span> <span style={{ color: '#6B7280' }}>Marcus:</span> Oh, yeah. I was looking at that earlier.</div>
                <div><span style={{ color: '#288BC5' }}>[14:22:14]</span> <span style={{ color: '#6B7280' }}>Hannah:</span> Great. I have an opening Thursday at 2pm or Friday at 10. Which works better?</div>
                <div style={{ color: '#9CA3AF', marginTop: 6 }}>…transcript continues</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <OpenClawCard
              title="Shorten discovery by 20s"
              body={<>Calls over 4 minutes book 12% less. Proposed prompt change removes the secondary objection-check question.</>}/>
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, padding: 16, background: '#fff' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Assistants</div>
              {[
                ['Acme Appointment Setter','acme-v4','3 tools','success'],
                ['Clearline Setter','clear-v2','4 tools','success'],
                ['Brightpath Qualifier','bright-v1','2 tools','warning'],
              ].map((r, i) => (
                <div key={i} style={{ padding: '10px 0', borderTop: i ? '1px solid #F3F4F6' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{r[0]}</div>
                      <div style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Geist Mono, monospace' }}>{r[1]} · {r[2]}</div>
                    </div>
                    <StatusPill tone={r[3]}>{r[3] === 'success' ? 'Live' : 'Needs review'}</StatusPill>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab !== 'Overview' && (
        <div style={{ padding: 40, textAlign: 'center', color: '#6B7280',
                       border: '1px dashed #E5E7EB', borderRadius: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>{tab} tab</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Reference screen — see Overview for the detailed layout.</div>
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.3 } }`}</style>
    </div>
  );
};

const Leads = () => (
  <div style={{ padding: 24, maxWidth: 1440, margin: '0 auto' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Leads</h1>
        <div style={{ fontSize: 13, color: '#6B7280', marginTop: 2 }}>47 total · 14 booked · 8 in follow-up</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" icon={Icons.Filter}>Filters</Button>
        <Button variant="secondary" icon={Icons.Arrow}>Export</Button>
      </div>
    </div>

    <div style={{ border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr 40px',
                     padding: '10px 16px', borderBottom: '1px solid #E5E7EB', background: '#FAFAFA',
                     fontSize: 10, color: '#6B7280', textTransform: 'uppercase',
                     letterSpacing: '0.08em', fontWeight: 500 }}>
        <div>LEAD</div><div>PHONE</div><div>STATUS</div><div>CAMPAIGN</div>
        <div style={{ textAlign: 'right' }}>CREATED</div>
        <div style={{ textAlign: 'right' }}>CPA</div><div/>
      </div>
      {[
        ['Jamie Whitfield','+1 (415) 555-0192','success','Booked','Acme — Spring','14:23','$42'],
        ['Marcus Chen','+1 (212) 555-0318','warning','No-show','Acme — Spring','11:05','$38'],
        ['Priya Shah','+1 (628) 555-0447','info','Scheduled','Clearline Roofing','09:47','$51'],
        ['David Kim','+1 (917) 555-0291','success','Booked','Acme — Spring','09:12','$38'],
        ['Sarah Martinez','+1 (312) 555-0184','info','Scheduled','Clearline','08:47','$51'],
        ['Thomas Ryan','+1 (646) 555-0739','danger','Failed','Brightpath','08:02','$102'],
        ['Olivia Park','+1 (408) 555-0428','neutral','Paused','Referral','07:31','$51'],
      ].map((r, i) => {
        const statusLabel = r[3];
        return (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr 40px',
            padding: '10px 16px', borderBottom: i < 6 ? '1px solid #F3F4F6' : 'none',
            fontSize: 13, alignItems: 'center', fontVariantNumeric: 'tabular-nums',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#288BC5',
                             color: '#fff', fontSize: 11, fontWeight: 600,
                             display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {r[0].split(' ').map(w => w[0]).join('')}
              </div>
              <div style={{ fontWeight: 500 }}>{r[0]}</div>
            </div>
            <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 12, color: '#374151' }}>{r[1]}</div>
            <div><StatusPill tone={r[2]}>{statusLabel}</StatusPill></div>
            <div style={{ color: '#6B7280' }}>{r[4]}</div>
            <div style={{ textAlign: 'right', color: '#6B7280' }}>{r[5]}</div>
            <div style={{ textAlign: 'right' }}>{r[6]}</div>
            <div style={{ textAlign: 'right' }}><Icons.MoreH size={16} color="#6B7280"/></div>
          </div>
        );
      })}
    </div>
  </div>
);

Object.assign(window, { AdsManager, HannahConsole, Leads });
