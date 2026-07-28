import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Crown, DollarSign, Users, Shield, Settings, TrendingUp, BarChart3, Download, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const SUBSCRIPTION_DATA = [
  { plan:'Free',       users:1240, revenue:0,      color:'rgba(255,255,255,0.40)', pct:58 },
  { plan:'Pro ₹199',   users:620,  revenue:123380, color:'#7B8CFF',               pct:29 },
  { plan:'Elite ₹499', users:180,  revenue:89820,  color:'#f5c842',               pct:8  },
  { plan:'Gym Plans',  users:105,  revenue:189000, color:'#34D399',               pct:5  },
];

const SYSTEM_SETTINGS = [
  { key:'maintenance_mode',  label:'Maintenance Mode',        value:false, desc:'Take app offline for updates' },
  { key:'new_registrations', label:'Allow New Registrations', value:true,  desc:'Open/close user registration' },
  { key:'ai_predictions',    label:'AI Predictions Active',   value:true,  desc:'Enable/disable AI calorie engine' },
  { key:'gym_enrollment',    label:'Gym Enrollment Open',     value:true,  desc:'Allow new gym memberships' },
];

export function SuperAdminPanel() {
  const { users } = useApp();
  const [settings, setSettings] = useState(SYSTEM_SETTINGS);
  const [refreshing, setRefreshing] = useState(false);

  const totalRevenue = SUBSCRIPTION_DATA.reduce((s,d)=>s+d.revenue,0);

  function toggleSetting(key) {
    setSettings(prev => prev.map(s => s.key===key ? { ...s, value:!s.value } : s));
    toast.success('System setting updated');
  }

  async function handleRefresh() {
    setRefreshing(true);
    await new Promise(r=>setTimeout(r,1200));
    setRefreshing(false);
    toast.success('Analytics refreshed!');
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom:28, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
            <Crown size={18} style={{ color:'#f5c842', filter:'drop-shadow(0 0 8px #f5c842)' }}/>
            <h1 className="page-title" style={{ margin:0 }}>Super Admin Panel</h1>
          </div>
          <p className="page-sub">Full platform control — subscriptions, analytics, system settings.</p>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn-ghost" onClick={handleRefresh}>
            <RefreshCw size={12} style={{ animation:refreshing?'spinAnim 1s linear infinite':undefined }}/> Refresh
          </button>
          <button className="btn-ghost" onClick={()=>toast.success('Report exported!')}>
            <Download size={12}/> Export Report
          </button>
        </div>
      </div>

      {/* Top stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
        {[
          { label:'Total Revenue',     value:`₹${(totalRevenue/1000).toFixed(0)}K`,  sub:'this month',  color:'#34D399', icon:DollarSign },
          { label:'Total Users',       value:users.length,                            sub:'registered',  color:'#7B8CFF', icon:Users      },
          { label:'Premium Rate',      value:'42%',                                   sub:'of all users',color:'#f5c842', icon:TrendingUp  },
          { label:'Admin Accounts',    value:users.filter(u=>u.role!=='user').length, sub:'staff total', color:'#5CE1E6', icon:Shield     },
        ].map((s,i)=>(
          <div key={i} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:`1px solid ${s.color}20`, borderRadius:16, padding:'18px 20px', boxShadow:`0 8px 24px rgba(0,0,0,0.45), 0 0 24px ${s.color}10` }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <span style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.28)', textTransform:'uppercase', letterSpacing:'0.08em' }}>{s.label}</span>
              <div style={{ width:30, height:30, borderRadius:8, background:`${s.color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <s.icon size={13} style={{ color:s.color }}/>
              </div>
            </div>
            <div style={{ fontSize:26, fontWeight:900, color:s.color, letterSpacing:'-0.5px' }}>{s.value}</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.28)', marginTop:4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        {/* Subscription breakdown */}
        <div className="card">
          <div className="section-header"><span className="section-title">Subscription Breakdown</span><span style={{ fontSize:11, color:'rgba(255,255,255,0.25)' }}>₹{(totalRevenue/1000).toFixed(0)}K total</span></div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {SUBSCRIPTION_DATA.map((s,i)=>(
              <div key={i}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, fontSize:12 }}>
                  <span style={{ color:'rgba(255,255,255,0.68)', fontWeight:600 }}>{s.plan}</span>
                  <div style={{ display:'flex', gap:12 }}>
                    <span style={{ color:'rgba(255,255,255,0.38)' }}>{s.users} users</span>
                    <span style={{ fontWeight:700, color:s.color }}>₹{s.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <div className="progress-track">
                  <div className="progress-bar" style={{ width:`${s.pct}%`, background:s.color, boxShadow:`0 0 8px ${s.color}50` }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System settings */}
        <div className="card">
          <div className="section-header">
            <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.30)', textTransform:'uppercase', letterSpacing:'0.07em' }}>
              <Settings size={12}/> System Settings
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column' }}>
            {settings.map((s,i)=>(
              <div key={s.key} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:i<settings.length-1?'1px solid rgba(255,255,255,0.04)':'none' }}>
                <div>
                  <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.75)', margin:0 }}>{s.label}</p>
                  <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'2px 0 0' }}>{s.desc}</p>
                </div>
                <div className={`toggle-track${s.value?' on':''}`} onClick={()=>toggleSetting(s.key)}>
                  <div className="toggle-thumb"/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User roles summary */}
      <div className="card">
        <div className="section-header"><span className="section-title">Role Distribution</span></div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
          {[
            { role:'Users',       count:users.filter(u=>u.role==='user').length,       icon:'👤', color:'rgba(255,255,255,0.55)', desc:'Regular members' },
            { role:'Admins',      count:users.filter(u=>u.role==='admin').length,       icon:'🛡️', color:'#7B8CFF',              desc:'Trainers & staff' },
            { role:'Super Admins',count:users.filter(u=>u.role==='superadmin').length,  icon:'👑', color:'#f5c842',              desc:'Platform owners' },
          ].map((r,i)=>(
            <div key={i} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:12, padding:'16px 18px', display:'flex', alignItems:'center', gap:14 }}>
              <span style={{ fontSize:28 }}>{r.icon}</span>
              <div>
                <p style={{ fontSize:22, fontWeight:900, color:r.color, margin:0, letterSpacing:'-0.5px' }}>{r.count}</p>
                <p style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.60)', margin:'2px 0 1px' }}>{r.role}</p>
                <p style={{ fontSize:11, color:'rgba(255,255,255,0.26)', margin:0 }}>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes spinAnim{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
