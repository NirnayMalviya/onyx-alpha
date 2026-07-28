import clsx from 'clsx';

const VARIANTS = {
  green:'badge-green', blue:'badge-blue', amber:'badge-amber',
  red:'badge-red', slate:'badge-slate', accent:'badge-accent',
  emerald:'badge-emerald', gold:'badge-gold', purple:'badge-accent',
};

export function Badge({ children, variant='green', className }) {
  return <span className={clsx(VARIANTS[variant] || 'badge-slate', className)}>{children}</span>;
}

export function PremiumBadge() {
  return (
    <span style={{background:'linear-gradient(135deg,#f5c842,#f0963a)',color:'#0B0B0F',fontSize:9,fontWeight:800,padding:'2px 7px',borderRadius:20,display:'inline-flex',alignItems:'center',gap:2}}>
      ⭐ PRO
    </span>
  );
}

export function Toggle({ on, onToggle }) {
  return (
    <div className={`toggle-track${on?' on':''}`} onClick={onToggle}>
      <div className="toggle-thumb" />
    </div>
  );
}
