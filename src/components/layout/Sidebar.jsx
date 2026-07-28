import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, Zap, History, Salad, Dumbbell,
  TrendingUp, CreditCard, Settings, ChevronRight,
  Users, BarChart3, ShieldCheck, Crown, Swords
} from 'lucide-react';
import clsx from 'clsx';

export function Sidebar() {
  const { user, isAdmin, isSuperAdmin } = useApp();
  const navigate = useNavigate();
  const initials = user?.name?.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) || 'U';

  const NAV = [
    { section:'MAIN', items:[
      { to:'/dashboard', icon:LayoutDashboard, label:'Dashboard' },
      { to:'/predict',   icon:Zap,             label:'AI Prediction', badge:'AI' },
      { to:'/history',   icon:History,          label:'History' },
      { to:'/diet',      icon:Salad,            label:'Diet Plans',   premium:true },
      { to:'/gym',       icon:Dumbbell,          label:'Gym Membership', badge2:'NEW' },
    ]},
    { section:'ANALYTICS', items:[
      { to:'/progress', icon:TrendingUp, label:'Progress' },
      { to:'/pricing',  icon:CreditCard, label:'Upgrade', badge3:'50% OFF' },
    ]},
    ...(isAdmin ? [{ section:'ADMIN', items:[
      { to:'/admin',          icon:BarChart3,  label:'Admin Dashboard' },
      { to:'/admin/users',    icon:Users,      label:'Manage Users' },
      { to:'/admin/workouts', icon:Dumbbell,    label:'Workout Plans' },
    ]}] : []),
    ...(isSuperAdmin ? [{ section:'SUPER ADMIN', items:[
      { to:'/superadmin', icon:Crown, label:'Super Admin Panel', glow:true },
    ]}] : []),
    { section:'ACCOUNT', items:[
      { to:'/settings', icon:Settings, label:'Settings' },
    ]},
  ];

  const roleBadge = () => {
    if (isSuperAdmin) return { label:'Super Admin', bg:'linear-gradient(135deg,#f5c842,#f0963a)', color:'#0B0B0F' };
    if (isAdmin)      return { label:'Admin',       bg:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', color:'#fff' };
    if (user?.plan === 'pro' || user?.plan === 'elite') return { label:'Pro', bg:'rgba(123,140,255,0.18)', color:'#a0aaff' };
    return null;
  };
  const badge = roleBadge();

  return (
    <aside style={{ position:'fixed', left:0, top:0, bottom:0, width:220, background:'rgba(255,255,255,0.025)', backdropFilter:'blur(14px)', WebkitBackdropFilter:'blur(14px)', borderRight:'1px solid rgba(255,255,255,0.06)', display:'flex', flexDirection:'column', zIndex:50 }}>
      {/* Logo */}
      <div style={{ padding:'20px 18px 10px', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:34, height:34, borderRadius:10, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 18px rgba(123,140,255,0.40)', flexShrink:0 }}>
          <Swords size={16} style={{ fill:'#fff', color:'#fff' }}/>
        </div>
        <div>
          <span style={{ fontSize:15, fontWeight:900, letterSpacing:'-0.3px', color:'rgba(255,255,255,0.92)' }}>
            Onyx<span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Alpha</span>
          </span>
          <div style={{ fontSize:9, color:'rgba(255,255,255,0.28)', letterSpacing:'0.12em', textTransform:'uppercase', marginTop:1 }}>AI Fitness</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'6px 10px', overflowY:'auto' }}>
        {NAV.map(group => (
          <div key={group.section}>
            <p style={{ fontSize:9, fontWeight:800, color:'rgba(255,255,255,0.18)', letterSpacing:'0.12em', padding:'16px 10px 5px', textTransform:'uppercase' }}>
              {group.section}
            </p>
            {group.items.map(item => (
              <NavLink key={item.to} to={item.to} style={{ textDecoration:'none' }}
                className={({ isActive }) => clsx('nav-item', isActive && 'active')}
              >
                <item.icon size={14} style={{ flexShrink:0, ...(item.glow ? { filter:'drop-shadow(0 0 6px #f5c842)' } : {}) }}/>
                <span style={{ flex:1, fontSize:13 }}>{item.label}</span>
                {item.badge  && <span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', color:'#fff', fontSize:9, fontWeight:800, padding:'2px 7px', borderRadius:20 }}>{item.badge}</span>}
                {item.badge2 && <span style={{ background:'linear-gradient(135deg,#34D399,#059669)', color:'#fff', fontSize:9, fontWeight:800, padding:'2px 7px', borderRadius:20 }}>{item.badge2}</span>}
                {item.badge3 && <span style={{ background:'linear-gradient(135deg,#f5c842,#f0963a)', color:'#0B0B0F', fontSize:9, fontWeight:800, padding:'2px 7px', borderRadius:20 }}>{item.badge3}</span>}
                {item.premium && <span style={{ background:'rgba(245,200,66,0.12)', border:'1px solid rgba(245,200,66,0.22)', color:'#fde68a', fontSize:9, fontWeight:800, padding:'2px 7px', borderRadius:20 }}>PRO</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div style={{ padding:'10px 10px 14px', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
        {user && (
          <div onClick={() => navigate('/settings')} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:10, cursor:'pointer', transition:'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background='transparent'}>
            <div style={{ width:32, height:32, borderRadius:'50%', flexShrink:0, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:800, color:'#fff', boxShadow:'0 0 12px rgba(123,140,255,0.30)' }}>
              {initials}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.82)', margin:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user.name}</p>
              {badge && (
                <span style={{ fontSize:9, fontWeight:800, padding:'1px 6px', borderRadius:20, background:badge.bg, color:badge.color, display:'inline-block', marginTop:2 }}>{badge.label}</span>
              )}
            </div>
            <ChevronRight size={12} style={{ color:'rgba(255,255,255,0.18)', flexShrink:0 }}/>
          </div>
        )}
      </div>
    </aside>
  );
}
