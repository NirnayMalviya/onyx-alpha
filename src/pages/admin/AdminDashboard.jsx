import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Users, Zap, TrendingUp, DollarSign, Activity, ArrowRight, Dumbbell } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';

const REVENUE_DATA = [
  {month:'Jan',revenue:42000},{month:'Feb',revenue:58000},{month:'Mar',revenue:71000},
  {month:'Apr',revenue:65000},{month:'May',revenue:89000},{month:'Jun',revenue:102000},
];
const SIGNUPS_DATA = [
  {week:'W1',users:12},{week:'W2',users:18},{week:'W3',users:24},{week:'W4',users:31},
];
const TT = { contentStyle:{background:'#16171e',border:'1px solid rgba(255,255,255,0.08)',borderRadius:10,fontSize:12,color:'rgba(255,255,255,0.8)',padding:'8px 12px'}, cursor:{fill:'rgba(255,255,255,0.025)'} };

export function AdminDashboard() {
  const { users } = useApp();
  const navigate  = useNavigate();
  const active    = users.filter(u=>u.status==='active').length;
  const premium   = users.filter(u=>u.plan!=='free').length;
  const admins    = users.filter(u=>u.role==='admin'||u.role==='superadmin').length;

  const STATS = [
    { label:'Total Users',     value:users.length, sub:`${active} active`, icon:Users,      color:'#7B8CFF' },
    { label:'Premium Members', value:premium,       sub:'paid plans',       icon:Zap,        color:'#f5c842' },
    { label:'Monthly Revenue', value:'₹2.4L',       sub:'+18% this month',  icon:DollarSign, color:'#34D399' },
    { label:'Predictions Made',value:'1.2M+',       sub:'all time',         icon:Activity,   color:'#f97316' },
  ];

  const recent = users.slice(0,5);

  return (
    <div>
      <div style={{ marginBottom:28, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-sub">Manage users, track performance, and monitor revenue.</p>
        </div>
        <button className="btn-primary" onClick={()=>navigate('/admin/users')}>
          <Users size={13}/> Manage Users
        </button>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
        {STATS.map((s,i)=>(
          <div key={i} className="stat-card-secondary">
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <span style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.28)', textTransform:'uppercase', letterSpacing:'0.08em' }}>{s.label}</span>
              <div style={{ width:32, height:32, borderRadius:8, background:`${s.color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <s.icon size={14} style={{ color:s.color }}/>
              </div>
            </div>
            <div style={{ fontSize:26, fontWeight:800, color:s.color, letterSpacing:'-0.5px' }}>{s.value}</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.30)', marginTop:4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        <div className="card">
          <div className="section-header"><span className="section-title">Monthly Revenue (₹)</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REVENUE_DATA}>
              <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7B8CFF"/><stop offset="100%" stopColor="#5CE1E6"/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={40}/>
              <Tooltip {...TT} formatter={v=>[`₹${v.toLocaleString()}`,'Revenue']}/>
              <Bar dataKey="revenue" fill="url(#revGrad)" radius={[6,6,0,0]} maxBarSize={28}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="section-header"><span className="section-title">New Signups (This Month)</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={SIGNUPS_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="week" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={26}/>
              <Tooltip {...TT} formatter={v=>[`${v} users`,'Signups']}/>
              <Line type="monotone" dataKey="users" stroke="#34D399" strokeWidth={2.5} dot={{r:5,fill:'#34D399',stroke:'#0B0B0F',strokeWidth:2}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent users */}
      <div className="card">
        <div className="section-header">
          <span className="section-title">Recent Users</span>
          <button style={{ fontSize:12,color:'#7B8CFF',fontWeight:600,background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4 }} onClick={()=>navigate('/admin/users')}>
            View all <ArrowRight size={11}/>
          </button>
        </div>
        <table className="data-table">
          <thead><tr><th>User</th><th>Role</th><th>Plan</th><th>Joined</th><th>Status</th><th>Workouts</th></tr></thead>
          <tbody>
            {recent.map(u=>(
              <tr key={u.id}>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ width:28, height:28, borderRadius:'50%', background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:800, color:'#fff', flexShrink:0 }}>
                      {u.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                    </div>
                    <div>
                      <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.78)', margin:0 }}>{u.name}</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:0 }}>{u.email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:20,
                    background: u.role==='superadmin'?'rgba(245,200,66,0.15)':u.role==='admin'?'rgba(123,140,255,0.15)':'rgba(255,255,255,0.06)',
                    color: u.role==='superadmin'?'#fde68a':u.role==='admin'?'#a0aaff':'rgba(255,255,255,0.50)',
                    border: `1px solid ${u.role==='superadmin'?'rgba(245,200,66,0.25)':u.role==='admin'?'rgba(123,140,255,0.25)':'rgba(255,255,255,0.08)'}`,
                  }}>{u.role}</span>
                </td>
                <td><span className="badge-slate">{u.plan}</span></td>
                <td style={{ color:'rgba(255,255,255,0.38)', fontSize:12 }}>{u.joined}</td>
                <td>
                  <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:20,
                    background: u.status==='active'?'rgba(52,211,153,0.12)':'rgba(239,68,68,0.10)',
                    color: u.status==='active'?'#34D399':'#f87171',
                    border:`1px solid ${u.status==='active'?'rgba(52,211,153,0.20)':'rgba(239,68,68,0.18)'}`,
                  }}>{u.status}</span>
                </td>
                <td style={{ fontWeight:700, color:'rgba(255,255,255,0.68)' }}>{u.workouts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
