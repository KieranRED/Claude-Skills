// InZone Admin — Shared components
// Desktop + Mobile variants exported to window for cross-script sharing.

const { useState, useEffect, useRef } = React;

// ============ ICONS (Lucide, inline SVG, 1.5px stroke) ============
const Icon = ({ d, size = 16, color = 'currentColor', strokeWidth = 1.5, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
       strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
       style={{ flexShrink: 0 }}>
    {children || <path d={d}/>}
  </svg>
);
const Icons = {
  Dashboard: (p) => <Icon {...p}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></Icon>,
  Megaphone: (p) => <Icon {...p}><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></Icon>,
  Phone: (p) => <Icon {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></Icon>,
  Users: (p) => <Icon {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></Icon>,
  Calendar: (p) => <Icon {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></Icon>,
  DollarSign: (p) => <Icon {...p}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></Icon>,
  MapPin: (p) => <Icon {...p}><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></Icon>,
  TrendingUp: (p) => <Icon {...p}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></Icon>,
  Sparkles: (p) => <Icon {...p}><path d="M12 2L9 9 2 12l7 3 3 7 3-7 7-3-7-3-3-7z"/></Icon>,
  Bell: (p) => <Icon {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></Icon>,
  Search: (p) => <Icon {...p}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></Icon>,
  Settings: (p) => <Icon {...p}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></Icon>,
  Check: (p) => <Icon {...p}><path d="M20 6 9 17l-5-5"/></Icon>,
  X: (p) => <Icon {...p}><path d="M18 6 6 18M6 6l12 12"/></Icon>,
  ChevronDown: (p) => <Icon {...p}><path d="m6 9 6 6 6-6"/></Icon>,
  ChevronRight: (p) => <Icon {...p}><path d="m9 18 6-6-6-6"/></Icon>,
  Play: (p) => <Icon {...p}><polygon points="5 3 19 12 5 21 5 3"/></Icon>,
  Pause: (p) => <Icon {...p}><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></Icon>,
  MoreH: (p) => <Icon {...p}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></Icon>,
  Menu: (p) => <Icon {...p}><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></Icon>,
  Arrow: (p) => <Icon {...p}><path d="M5 12h14M12 5l7 7-7 7"/></Icon>,
  Mic: (p) => <Icon {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/></Icon>,
  Filter: (p) => <Icon {...p}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></Icon>,
  ArrowLeft: (p) => <Icon {...p}><path d="M19 12H5M12 19l-7-7 7-7"/></Icon>,
};

// ============ STATUS PILL ============
const pillStyles = {
  success: { bg: '#D1FAE5', fg: '#047857' },
  warning: { bg: '#FEF3C7', fg: '#B45309' },
  danger:  { bg: '#FEE2E2', fg: '#B91C1C' },
  info:    { bg: '#DBEAFE', fg: '#1D4ED8' },
  neutral: { bg: '#F5F5F5', fg: '#4B5563' },
};
const StatusPill = ({ tone = 'neutral', children, dot = true }) => {
  const s = pillStyles[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 11, fontWeight: 500,
      padding: '3px 8px', borderRadius: 4,
      background: s.bg, color: s.fg,
      whiteSpace: 'nowrap'
    }}>
      {dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.fg, flexShrink: 0 }}/>}
      {children}
    </span>
  );
};

// ============ ROLE BADGE ============
const roleStyles = {
  SUPER_ADMIN:   { bg: '#EDE9FE', fg: '#7C3AED' },
  AGENCY_MEMBER: { bg: '#E2E8F0', fg: '#334155' },
  CLIENT_OWNER:  { bg: '#DCEFFB', fg: '#288BC5' },
  CLIENT_ADMIN:  { bg: '#DCEFFB', fg: '#288BC5' },
  CLIENT_STAFF:  { bg: '#DCEFFB', fg: '#288BC5' },
  CLOSER:        { bg: '#FEF3C7', fg: '#D97706' },
  EMPLOYEE:      { bg: '#D1FAE5', fg: '#059669' },
};
const RoleBadge = ({ role }) => {
  const s = roleStyles[role] || roleStyles.AGENCY_MEMBER;
  return <span style={{
    fontFamily: 'Geist Mono, ui-monospace, monospace',
    fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
    padding: '3px 7px', borderRadius: 4,
    background: s.bg, color: s.fg,
  }}>{role}</span>;
};

// ============ METRIC CARD ============
const MetricCard = ({ label, value, delta, tone = 'neutral' }) => (
  <div style={{
    flex: 1, minWidth: 0,
    border: '1px solid #E5E7EB', borderRadius: 8, padding: 16,
    background: '#fff',
  }}>
    <div style={{ fontSize: 11, color: '#6B7280', textTransform: 'uppercase',
                   letterSpacing: '0.08em', fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 6,
                   fontVariantNumeric: 'tabular-nums', lineHeight: 1.1, color: '#0A0A0A' }}>{value}</div>
    {delta && (
      <div style={{ fontSize: 12, marginTop: 4, fontVariantNumeric: 'tabular-nums',
                     color: tone === 'success' ? '#10B981' : tone === 'danger' ? '#EF4444' : '#6B7280' }}>
        {delta}
      </div>
    )}
  </div>
);

// ============ BUTTON ============
const Button = ({ variant = 'secondary', size = 'md', children, onClick, icon: LeftIcon, style = {}, ...rest }) => {
  const variants = {
    primary:   { bg: '#288BC5', fg: '#fff', border: 'none' },
    secondary: { bg: '#fff', fg: '#0A0A0A', border: '1px solid #E5E7EB' },
    tertiary:  { bg: 'transparent', fg: '#288BC5', border: 'none' },
    danger:    { bg: '#EF4444', fg: '#fff', border: 'none' },
    ghost:     { bg: 'transparent', fg: '#0A0A0A', border: 'none' },
  };
  const sizes = {
    sm: { padding: '4px 10px', fontSize: 12, radius: 4 },
    md: { padding: '7px 14px', fontSize: 13, radius: 6 },
    lg: { padding: '10px 18px', fontSize: 14, radius: 8 },
  };
  const v = variants[variant], s = sizes[size];
  return (
    <button onClick={onClick}
      style={{
        fontFamily: 'Geist, sans-serif', fontWeight: 500, cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: v.bg, color: v.fg, border: v.border,
        padding: s.padding, fontSize: s.fontSize, borderRadius: s.radius,
        transition: 'all 150ms cubic-bezier(0.16,1,0.3,1)',
        ...style,
      }}
      {...rest}
    >
      {LeftIcon && <LeftIcon size={14} color={v.fg}/>}
      {children}
    </button>
  );
};

Object.assign(window, { Icon, Icons, StatusPill, RoleBadge, MetricCard, Button });
