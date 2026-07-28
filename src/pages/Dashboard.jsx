import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/ui/Card';
import { ProgressRow } from '../components/ui/Progress';
import { AI_TIPS } from '../utils/data';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Zap, Flame, Timer, Droplets, Heart, ChevronRight, BookmarkPlus, Dumbbell, Shield, Crown } from 'lucide-react';
import toast from 'react-hot-toast';

function getGreeting() {
  const h = new Date().getHours();
  return h<12?'Good morning':h<17?'Good afternoon':'Good evening';
}

const TT = {
  contentStyle:{ background:'#16171e', border:'1px solid rgba(255,255,255,0.08)', borderRadius:10, fontSize:12, color:'rgba(255,255,255,0.8)', padding:'8px 12px' },
  cursor:{ fill:'rgba(255,255,255,0.025)' },
};

export function Dashboard() {
  const { user, predictions, weeklyData, todayCalories, todayActiveMinutes, goalCalories, waterGlasses, setWaterGlasses, gymMembership, isAdmin, isSuperAdmin } = useApp();
  const navigate  = useNavigate();
  const tip       = AI_TIPS[0];
  const firstName = user?.name?.split(' ')[0] || 'there';
  const recent    = predictions.slice(0,4);
  const weekTotal = weeklyData.reduce((s,d)=>s+d.calories,0);
  const pct       = Math.round(((todayCalories||487)/goalCalories)*100);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom:24, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
            <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:'-0.4px', color:'rgba(255,255,255,0.92)', margin:0 }}>
              {getGreeting()}, {firstName} 👋
            </h1>
            {isSuperAdmin && <span style={{ fontSize:11, fontWeight:800, padding:'2px 8px', borderRadius:20, background:'rgba(245,200,66,0.12)', color:'#fde68a', border:'1px solid rgba(245,200,66,0.22)', display:'flex', alignItems:'center', gap:4 }}><Crown size={10}/>Super Admin</span>}
            {isAdmin && !isSuperAdmin && <span style={{ fontSize:11, fontWeight:800, padding:'2px 8px', borderRadius:20, background:'rgba(123,140,255,0.12)', color:'#a0aaff', border:'1px solid rgba(123,140,255,0.22)', display:'flex', alignItems:'center', gap:4 }}><Shield size={10}/>Admin</span>}
          </div>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.30)', marginTop:2 }}>
            {new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · Here's your OnyxAlpha overview.
          </p>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          {isAdmin && <button className="btn-ghost" onClick={()=>navigate('/admin')}><Shield size={13}/>Admin Panel</button>}
          <button className="btn-primary" onClick={()=>navigate('/predict')}><Zap size={13} style={{fill:'#fff'}}/>New Prediction</button>
        </div>
      </div>

      {/* Gym membership banner */}
      {gymMembership && (
        <div style={{ background:'linear-gradient(135deg,rgba(52,211,153,0.08),rgba(92,225,230,0.05))', border:'1px solid rgba(52,211,153,0.20)', borderRadius:12, padding:'12px 18px', marginBottom:18, display:'flex', alignItems:'center', gap:12 }}>
          <Dumbbell size={16} style={{ color:'#34D399' }}/>
          <span style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.75)' }}>
            🏋️ Active Gym Membership: <span style={{ color:'#34D399', fontWeight:800 }}>{gymMembership === 'strength' ? 'Strength Only' : gymMembership === 'cardio' ? 'Cardio + Strength' : 'Elite Fitness'}</span>
          </span>
          <button onClick={()=>navigate('/gym')} style={{ marginLeft:'auto', fontSize:11, color:'#34D399', fontWeight:700, background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:3 }}>Manage <ChevronRight size={10}/></button>
        </div>
      )}

      {/* Stats grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:14, marginBottom:22 }}>
        <StatCard primary label="Calories Burned" value={todayCalories||487} sub={`of ${goalCalories} kcal goal`} icon={<Flame size={12} style={{color:'#7B8CFF'}}/>} trend="12%" trendUp />
        <StatCard primary label="Active Minutes"  value={todayActiveMinutes}  sub="of 60 min goal"              icon={<Timer size={12} style={{color:'#5CE1E6'}}/>} trend="8%" trendUp />
        <StatCard label="Water Intake"    value={`${waterGlasses}`}          sub="of 8 glasses"                icon={<Droplets size={12} style={{color:'rgba(92,225,230,0.7)'}}/>}   valueColor="rgba(92,225,230,0.80)"  trend="2" trendUp={false} />
        <StatCard label="Avg Heart Rate"  value="118"                         sub="bpm · Cardio zone"           icon={<Heart size={12} style={{color:'rgba(251,146,60,0.8)'}}/>}      valueColor="rgba(251,146,60,0.82)" />
      </div>

      {/* Row 2 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        <div className="card">
          <div className="section-header">
            <span className="section-title">Daily Goal Progress</span>
            <span style={{ fontSize:12, fontWeight:800, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>{pct}%</span>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:16 }}>
            <ProgressRow label="Calories Burned" value={todayCalories||487} max={goalCalories} unit=" kcal" />
            <ProgressRow label="Active Minutes"  value={todayActiveMinutes}   max={60}    unit=" min"    color="linear-gradient(90deg,rgba(92,225,230,0.8),rgba(52,211,153,0.8))" />
            <ProgressRow label="Water Intake"    value={waterGlasses} max={8} unit=" glasses" color="linear-gradient(90deg,rgba(92,225,230,0.6),rgba(123,140,255,0.5))" />
            <ProgressRow label="Daily Steps"     value={7243} max={10000}       color="linear-gradient(90deg,rgba(251,146,60,0.7),rgba(245,200,66,0.6))" />
          </div>
          <div style={{ paddingTop:14, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
            <p style={{ fontSize:9, fontWeight:700, color:'rgba(255,255,255,0.18)', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:8 }}>Quick Add Water</p>
            <div style={{ display:'flex', gap:5 }}>
              {[...Array(8)].map((_,i)=>(
                <button key={i} onClick={()=>{setWaterGlasses(i+1);toast.success(`Water: ${i+1}/8 💧`);}}
                  style={{ flex:1, height:18, borderRadius:4, border:'none', cursor:'pointer', transition:'all 0.2s',
                    background:i<waterGlasses?'linear-gradient(90deg,#7B8CFF,#5CE1E6)':'rgba(255,255,255,0.06)',
                    boxShadow:i<waterGlasses?'0 0 6px rgba(123,140,255,0.30)':'none' }}/>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <span className="section-title">This Week</span>
            <span style={{ fontSize:11, color:'rgba(255,255,255,0.25)' }}>{weekTotal.toLocaleString()} kcal</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} barSize={22}>
              <defs>
                <linearGradient id="todayGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B8CFF"/><stop offset="100%" stopColor="#5CE1E6"/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={30}/>
              <Tooltip {...TT} formatter={v=>[`${v} kcal`,'Burned']}/>
              <Bar dataKey="calories" radius={[6,6,0,0]}
                shape={(props)=>{
                  const isLast = props.index===weeklyData.length-1;
                  return <rect x={props.x} y={props.y} width={props.width} height={props.height} rx={6} fill={isLast?'url(#todayGrad)':'rgba(255,255,255,0.07)'} style={isLast?{filter:'drop-shadow(0 0 8px rgba(123,140,255,0.50))'}:{}}/>;
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
        <div style={{ background:'linear-gradient(145deg,rgba(123,140,255,0.07),rgba(92,225,230,0.04))', border:'1px solid rgba(123,140,255,0.14)', borderRadius:16, padding:'20px 22px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'#7B8CFF', boxShadow:'0 0 8px #7B8CFF' }}/>
            <span style={{ fontSize:10, fontWeight:800, color:'rgba(123,140,255,0.78)', textTransform:'uppercase', letterSpacing:'0.08em' }}>OnyxAlpha AI · Live</span>
          </div>
          <p style={{ fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.82)', marginBottom:8 }}>{tip.icon} {tip.title}</p>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.42)', lineHeight:1.65 }}>{tip.body}</p>
          <div style={{ display:'flex', gap:8, marginTop:14 }}>
            <button className="btn-ghost btn-sm" onClick={()=>toast.success('Tip saved!')}><BookmarkPlus size={11}/> Save</button>
            <button className="btn-secondary btn-sm" onClick={()=>navigate('/predict')}>Predict →</button>
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <span className="section-title">Recent Predictions</span>
            <button style={{ fontSize:12,color:'#7B8CFF',fontWeight:600,background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:2 }} onClick={()=>navigate('/history')}>
              View all <ChevronRight size={11}/>
            </button>
          </div>
          {recent.length>0 ? (
            <table className="data-table">
              <thead><tr><th>Activity</th><th>Duration</th><th>Calories</th></tr></thead>
              <tbody>
                {recent.map(p=>(
                  <tr key={p.id}>
                    <td><span className="badge-slate">{p.activity}</span></td>
                    <td style={{ color:'rgba(255,255,255,0.32)', fontSize:12 }}>{p.duration} min</td>
                    <td><span className="badge-accent">🔥 {p.calories}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ textAlign:'center', padding:'32px 0' }}>
              <p style={{ fontSize:32, marginBottom:8 }}>📊</p>
              <p style={{ fontWeight:700, fontSize:14, color:'rgba(255,255,255,0.60)', marginBottom:12 }}>No predictions yet</p>
              <button className="btn-primary btn-sm" onClick={()=>navigate('/predict')}>Start Now →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
