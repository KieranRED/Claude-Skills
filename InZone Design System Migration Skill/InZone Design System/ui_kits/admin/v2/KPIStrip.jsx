// KPI strip — 6 real KPIs from dashboard source, each with sparkline + delta
const KPIS = [
  { label: 'Active Clients',  value: '14',     delta: +2,   deltaLabel: 'new this month', spark: [10,10,11,11,12,12,13,14], color: C.blue },
  { label: 'Total Leads',     value: '1,284',  delta: +18.4, deltaLabel: 'vs prev period', spark: [780,820,900,950,1020,1110,1190,1284], color: C.blue },
  { label: 'Hannah Calls',    value: '3,471',  delta: +9.2,  deltaLabel: '96% answer rate', spark: [2100,2400,2550,2800,3000,3180,3290,3471], color: C.blueLight },
  { label: 'Active Campaigns',value: '47',     delta: +3,    deltaLabel: 'Meta + Google',  spark: [38,40,42,43,44,45,46,47], color: C.blue },
  { label: 'Pipeline Win Rate',value: '34.2%', delta: +2.1,  deltaLabel: 'booked → closed', spark: [28,29,30,31,32,33,33.5,34.2], color: C.success },
  { label: 'Pending Approvals',value: '8',     delta: -3,    deltaLabel: 'down from 11',    spark: [14,13,13,12,11,10,9,8], color: C.warn, dangerous: true },
];

const KPIStrip = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10, marginBottom: 14 }}>
    {KPIS.map((k, i) => {
      const up = k.delta > 0;
      const goodDirection = k.dangerous ? !up : up;
      return (
        <div key={i} style={{
          background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12,
          padding: '14px 14px 10px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ fontSize: 10.5, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{k.label}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
            <div style={{ fontSize: 26, fontWeight: 600, color: C.text, letterSpacing: '-0.02em', fontFamily: 'Geist, system-ui', lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: goodDirection ? C.success : C.danger, display: 'flex', alignItems: 'center', gap: 2 }}>
              {up ? <I.ArrowUp s={10}/> : <I.ArrowDown s={10}/>}
              {Math.abs(k.delta)}{typeof k.delta === 'number' && !Number.isInteger(k.delta) ? '%' : (k.label.includes('Rate') ? 'pp' : '')}
            </div>
          </div>
          <div style={{ fontSize: 10.5, color: C.muted, marginBottom: 6 }}>{k.deltaLabel}</div>
          <div style={{ marginLeft: -14, marginRight: -14, marginBottom: -10 }}>
            <SparkLine data={k.spark} color={k.color} height={32} />
          </div>
        </div>
      );
    })}
  </div>
);

window.KPIStrip = KPIStrip;
