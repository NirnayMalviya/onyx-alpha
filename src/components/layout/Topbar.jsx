import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Bell, HelpCircle, Zap, Shield, Crown } from 'lucide-react';
import { useState } from 'react';

const TITLES = {
  '/dashboard':'Dashboard', '/predict':'AI Prediction', '/history':'History',
  '/diet':'Diet Plans', '/gym':'Gym Membership', '/progress':'Progress',
  '/pricing':'Pricing & Plans', '/settings':'Settings',
  '/admin':'Admin Dashboard', '/admin/users':'Manage Users',
  '/admin/workouts':'Workout Plans', '/superadmin':'Super Admin Panel',
};

export function Topbar() {
  const { user, notifications, unreadNotifs, markNotifRead, isAdmin, isSuperAdmin } = useApp();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [open, setOpen] = useState(false);
  const title    = TITLES[location.pathname] || 'OnyxAlpha';
  const initials = user?.name?.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) || 'U';

  const iconBtn = { width:34, height:34, borderRadius:9, border:'1px solid rgba(255,255,255,0.07)', background:'rgba(255,255,255,0.04)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.40)', position:'relative', transition:'all 0.2s' };

  return (
    <header style={{ position:'fixed', top:0, left:220, right:0, height:56, background:'rgba(11,11,15,0.75)', backdropFilter:'blur(12px)', WebkitBackdropFilter:'blur(12px)', borderBottom:'1px solid rgba(255,255,255,0.06)', display:'flex', alignItems:'center', padding:'0 28px', gap:14, zIndex:40 }}>
      <span style={{ fontSize:15, fontWeight:700, flex:1, color:'rgba(255,255,255,0.85)', letterSpacing:'-0.1px' }}>{title}</span>

      {/* Role indicator */}
      {isSuperAdmin && (
        <div style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(245,200,66,0.10)', border:'1px solid rgba(245,200,66,0.22)', borderRadius:20, padding:'4px 10px' }}>
          <Crown size={11} style={{ color:'#f5c842' }}/>
          <span style={{ fontSize:11, fontWeight:700, color:'#fde68a' }}>Super Admin</span>
        </div>
      )}
      {isAdmin && !isSuperAdmin && (
        <div style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(123,140,255,0.10)', border:'1px solid rgba(123,140,255,0.22)', borderRadius:20, padding:'4px 10px' }}>
          <Shield size={11} style={{ color:'#7B8CFF' }}/>
          <span style={{ fontSize:11, fontWeight:700, color:'#a0aaff' }}>Admin</span>
        </div>
      )}

      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        {/* Notifications */}
        <div style={{ position:'relative' }}>
          <button style={iconBtn} onClick={() => setOpen(v=>!v)}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.08)';e.currentTarget.style.color='rgba(255,255,255,0.75)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.04)';e.currentTarget.style.color='rgba(255,255,255,0.40)';}}>
            <Bell size={14}/>
            {unreadNotifs > 0 && <span style={{ position:'absolute', top:7, right:7, width:6, height:6, background:'#7B8CFF', borderRadius:'50%', border:'2px solid #0B0B0F' }}/>}
          </button>
          {open && (
            <div style={{ position:'absolute', right:0, top:42, width:300, background:'#16171e', border:'1px solid rgba(255,255,255,0.08)', borderRadius:14, boxShadow:'0 16px 48px rgba(0,0,0,0.70)', zIndex:999, overflow:'hidden' }}>
              <div style={{ padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,0.06)', display:'flex', justifyContent:'space-between' }}>
                <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.78)' }}>Notifications</span>
                <span style={{ fontSize:11, color:'#7B8CFF', cursor:'pointer', fontWeight:600 }} onClick={()=>notifications.forEach(n=>markNotifRead(n.id))}>Mark all read</span>
              </div>
              {notifications.map(n => (
                <div key={n.id} onClick={()=>{markNotifRead(n.id);setOpen(false);}}
                  style={{ padding:'11px 16px', borderBottom:'1px solid rgba(255,255,255,0.03)', cursor:'pointer', display:'flex', gap:10, background:!n.read?'rgba(123,140,255,0.04)':'transparent', transition:'background 0.15s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.04)'}
                  onMouseLeave={e=>e.currentTarget.style.background=!n.read?'rgba(123,140,255,0.04)':'transparent'}>
                  <div style={{ width:6, height:6, borderRadius:'50%', background:!n.read?'#7B8CFF':'transparent', marginTop:5, flexShrink:0 }}/>
                  <div>
                    <p style={{ fontSize:12, color:'rgba(255,255,255,0.72)', margin:0 }}>{n.text}</p>
                    <p style={{ fontSize:10, color:'rgba(255,255,255,0.26)', margin:'3px 0 0' }}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button style={iconBtn}><HelpCircle size={14}/></button>

        {user?.plan !== 'pro' && !isAdmin && (
          <button className="btn-upgrade btn-sm" onClick={()=>navigate('/pricing')}>
            <Zap size={11} style={{fill:'#0B0B0F'}}/> Upgrade
          </button>
        )}

        <div onClick={()=>navigate('/settings')} style={{ width:32, height:32, borderRadius:'50%', cursor:'pointer', background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:800, color:'#fff', boxShadow:'0 0 12px rgba(123,140,255,0.30)' }}>
          {initials}
        </div>
      </div>
    </header>
  );
}
