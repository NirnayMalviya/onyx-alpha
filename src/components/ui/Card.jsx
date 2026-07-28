import clsx from 'clsx';

export function Card({ children, className, glow=false, onClick }) {
  return (
    <div className={clsx(glow ? 'card-glow' : 'card', className)} onClick={onClick}>
      {children}
    </div>
  );
}

export function CardSm({ children, className }) {
  return <div className={clsx('card-sm', className)}>{children}</div>;
}

export function SectionHeader({ title, action }) {
  return (
    <div className="section-header">
      <span className="section-title">{title}</span>
      {action}
    </div>
  );
}

export function StatCard({ label, value, sub, icon, valueColor, trend, trendUp, primary=false }) {
  return (
    <div className={primary ? 'stat-card-primary' : 'stat-card-secondary'}>
      <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.28)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom: primary ? 10 : 8 }}>
        {icon}
        <span>{label}</span>
      </div>
      {primary ? (
        <div style={{ fontSize:44, fontWeight:900, letterSpacing:'-1px', lineHeight:1, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', filter:'drop-shadow(0 0 14px rgba(123,140,255,0.35))' }}>
          {value}
        </div>
      ) : (
        <div style={{ fontSize:26, fontWeight:800, letterSpacing:'-0.5px', color: valueColor || 'rgba(255,255,255,0.85)' }}>
          {value}
        </div>
      )}
      {sub && (
        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:5 }}>
          <span style={{ fontSize:12, color:'rgba(255,255,255,0.33)' }}>{sub}</span>
          {trend !== undefined && (
            <span style={{ fontSize:11, fontWeight:700, padding:'2px 7px', borderRadius:20, background:trendUp ? 'rgba(52,211,153,0.12)' : 'rgba(239,68,68,0.12)', border:`1px solid ${trendUp ? 'rgba(52,211,153,0.20)' : 'rgba(239,68,68,0.20)'}`, color:trendUp ? '#6ee7b7' : '#fca5a5' }}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={clsx('skeleton', className)} />;
}
