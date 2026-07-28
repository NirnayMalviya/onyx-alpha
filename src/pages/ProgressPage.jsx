import { useApp } from '../context/AppContext';
import { StatCard } from '../components/ui/Card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';
import { Flame, Trophy, Calendar, TrendingUp } from 'lucide-react';

const ACT_PIE = [
  {name:'Running',value:35,color:'#f97316'},{name:'Cycling',value:22,color:'#7B8CFF'},
  {name:'HIIT',value:18,color:'#ef4444'},{name:'Swimming',value:15,color:'#5CE1E6'},
  {name:'Other',value:10,color:'rgba(255,255,255,0.20)'},
];
const WEIGHT   = [{week:'Week 1',weight:74.2},{week:'Week 2',weight:73.6},{week:'Week 3',weight:73.0},{week:'Week 4',weight:72.0}];
const HR_DATA  = [{day:'Mon',avg:125,peak:158},{day:'Tue',avg:112,peak:142},{day:'Wed',avg:138,peak:165},{day:'Thu',avg:96,peak:122},{day:'Fri',avg:130,peak:155},{day:'Sat',avg:142,peak:172},{day:'Sun',avg:118,peak:148}];
const TT = { contentStyle:{background:'#16171e',border:'1px solid rgba(255,255,255,0.08)',borderRadius:10,fontSize:12,color:'rgba(255,255,255,0.8)',padding:'8px 12px'}, cursor:{fill:'rgba(255,255,255,0.025)'} };

export function ProgressPage() {
  const { weeklyData, monthlyData } = useApp();
  const weekTotal = weeklyData.reduce((s,d) => s + d.calories, 0);
  const weekAvg   = Math.round(weekTotal / 7);
  const best      = weeklyData.reduce((a,b) => a.calories > b.calories ? a : b, weeklyData[0]);

  return (
    <div>
      <div style={{ marginBottom:28 }}>
        <h1 className="page-title">Progress Analytics</h1>
        <p className="page-sub">Deep insights into your fitness journey over time.</p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:14, marginBottom:20 }}>
        <StatCard primary label="This Week"     value={weekTotal.toLocaleString()} sub="kcal burned total" icon={<Flame size={12} style={{color:'#7B8CFF'}}/>} trend="14%" trendUp />
        <StatCard label="Daily Average" value={weekAvg} sub="kcal per day"     icon={<TrendingUp size={12} style={{color:'rgba(92,225,230,0.7)'}}/>} valueColor="rgba(255,255,255,0.82)" trend="8%" trendUp />
        <StatCard label="Best Day"      value={best?.calories} sub={`kcal · ${best?.day}`} icon={<Trophy size={12} style={{color:'#f5c842'}}/>} valueColor="#f5c842" />
        <StatCard label="Streak"        value="7 🔥" sub="days active"         icon={<Calendar size={12} style={{color:'rgba(251,146,60,0.8)'}}/>} valueColor="rgba(251,146,60,0.82)" />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        <div className="card">
          <div className="section-header"><span className="section-title">Weekly Calorie Burn</span><span className="badge-accent">{weekTotal.toLocaleString()} kcal</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7B8CFF" stopOpacity={0.20}/>
                  <stop offset="95%" stopColor="#7B8CFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={30}/>
              <Tooltip {...TT} formatter={v=>[`${v} kcal`,'Burned']}/>
              <Area type="monotone" dataKey="calories" stroke="#7B8CFF" strokeWidth={2.5} fill="url(#aGrad)" dot={{r:4,fill:'#7B8CFF',stroke:'#0B0B0F',strokeWidth:2}} activeDot={{r:6}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="section-header"><span className="section-title">Activity Mix</span><span style={{fontSize:11,color:'rgba(255,255,255,0.22)'}}>This month</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={ACT_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={76} paddingAngle={3} dataKey="value">
                {ACT_PIE.map((e,i) => <Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip {...TT} formatter={v=>[`${v}%`,'Share']}/>
              <Legend iconType="circle" iconSize={7} wrapperStyle={{fontSize:11}}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
        <div className="card">
          <div className="section-header"><span className="section-title">Monthly Progress</span></div>
          <ResponsiveContainer width="100%" height={185}>
            <LineChart data={monthlyData}>
              <defs>
                <linearGradient id="lGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor="#7B8CFF"/>
                  <stop offset="100%" stopColor="#5CE1E6"/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="week" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={36}/>
              <Tooltip {...TT} formatter={v=>[`${v} kcal`,'Weekly Total']}/>
              <Line type="monotone" dataKey="calories" stroke="url(#lGrad)" strokeWidth={2.5} dot={{r:5,fill:'#7B8CFF',stroke:'#0B0B0F',strokeWidth:2}} activeDot={{r:7}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="section-header"><span className="section-title">Heart Rate Trends</span><span style={{fontSize:11,color:'rgba(255,255,255,0.22)'}}>Avg & Peak</span></div>
          <ResponsiveContainer width="100%" height={185}>
            <BarChart data={HR_DATA} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={30} domain={[60,180]}/>
              <Tooltip {...TT} formatter={v=>[`${v} bpm`]}/>
              <Bar dataKey="avg"  name="Avg HR"  fill="rgba(123,140,255,0.45)" radius={[4,4,0,0]} maxBarSize={14}/>
              <Bar dataKey="peak" name="Peak HR" fill="rgba(239,68,68,0.65)"   radius={[4,4,0,0]} maxBarSize={14}/>
              <Legend iconType="square" iconSize={7} wrapperStyle={{fontSize:11}}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
        <div className="card">
          <div className="section-header"><span className="section-title">Weight Trend</span><span className="badge-emerald">-2.2 kg</span></div>
          <ResponsiveContainer width="100%" height={170}>
            <LineChart data={WEIGHT}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="week" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={38} domain={[71,75]}/>
              <Tooltip {...TT} formatter={v=>[`${v} kg`,'Weight']}/>
              <Line type="monotone" dataKey="weight" stroke="#34D399" strokeWidth={2.5} dot={{r:5,fill:'#34D399',stroke:'#0B0B0F',strokeWidth:2}} activeDot={{r:7}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="section-header"><span className="section-title">Active Minutes</span></div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="day" tick={{fontSize:11,fill:'rgba(255,255,255,0.25)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:'rgba(255,255,255,0.20)'}} axisLine={false} tickLine={false} width={26}/>
              <Tooltip {...TT} formatter={v=>[`${v} min`,'Active']}/>
              <Bar dataKey="minutes" fill="rgba(92,225,230,0.45)" radius={[4,4,0,0]} maxBarSize={22}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
