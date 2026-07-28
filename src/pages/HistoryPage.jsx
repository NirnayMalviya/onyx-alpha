import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getActivityColor } from '../utils/predict';
import { Search, Download, Plus } from 'lucide-react';

const FILTERS = ['All','Running','Cycling','HIIT','Swimming','Walking','Yoga','Weight Training'];

export function HistoryPage() {
  const { predictions } = useApp();
  const navigate = useNavigate();
  const [search, setSearch]   = useState('');
  const [act,    setAct]      = useState('All');
  const [sort,   setSort]     = useState('desc');

  const filtered = predictions
    .filter(p => act === 'All' || p.activity === act)
    .filter(p => !search || p.activity.toLowerCase().includes(search.toLowerCase()) || (p.date||'').toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sort === 'desc' ? b.id - a.id : a.id - b.id);

  const total = predictions.reduce((s,p) => s + p.calories, 0);
  const best  = predictions.length ? Math.max(...predictions.map(p => p.calories)) : 0;

  const chip = (active, label, onClick) => (
    <button onClick={onClick} style={{ padding:'5px 11px', borderRadius:7, fontSize:11, fontWeight:600, cursor:'pointer', border:'none', fontFamily:'inherit', transition:'all 0.18s', background:active?'rgba(123,140,255,0.16)':'rgba(255,255,255,0.04)', color:active?'#a0aaff':'rgba(255,255,255,0.38)', outline:active?'1px solid rgba(123,140,255,0.25)':'none', whiteSpace:'nowrap' }}>
      {label}
    </button>
  );

  return (
    <div>
      <div style={{ marginBottom:24, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div><h1 className="page-title">Prediction History</h1><p className="page-sub">All your calorie predictions in one place.</p></div>
        <button className="btn-primary" onClick={() => navigate('/predict')}><Plus size={13}/>New Prediction</button>
      </div>

      {/* Summary */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginBottom:18 }}>
        {[
          {label:'Total Predictions',   value:predictions.length,           color:'rgba(255,255,255,0.82)'},
          {label:'Total Calories Burned',value:`${total.toLocaleString()} kcal`, color:'#fde68a'},
          {label:'Best Session',         value:`${best} kcal`,               color:'#f87171'},
        ].map(s => (
          <div key={s.label} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:14, padding:'16px 18px', boxShadow:'0 8px 24px rgba(0,0,0,0.45)' }}>
            <p style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.22)', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 6px' }}>{s.label}</p>
            <p style={{ fontSize:22, fontWeight:800, color:s.color, margin:0, letterSpacing:'-0.3px' }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        {/* Filters */}
        <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:8, marginBottom:16 }}>
          <div style={{ position:'relative', flex:1, minWidth:180 }}>
            <Search size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.25)' }}/>
            <input className="form-control" placeholder="Search activity or date…" value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft:34 }}/>
          </div>
          <div style={{ display:'flex', gap:4, flexWrap:'wrap' }}>
            {FILTERS.map(f => chip(act===f, f, () => setAct(f)))}
          </div>
          {chip(false, sort==='desc'?'↓ Newest':'↑ Oldest', () => setSort(d => d==='desc'?'asc':'desc'))}
          <button className="btn-ghost btn-sm" onClick={() => {
            const csv = ['Date,Activity,Duration,Heart Rate,Calories,BMI', ...filtered.map(p=>`${p.date},${p.activity},${p.duration},${p.hr},${p.calories},${p.bmi}`)].join('\n');
            const a = document.createElement('a'); a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv); a.download='fitai_history.csv'; a.click();
          }}><Download size={11}/> Export CSV</button>
        </div>

        {filtered.length > 0 ? (
          <div style={{ overflowX:'auto' }}>
            <table className="data-table">
              <thead>
                <tr><th>#</th><th>Date & Time</th><th>Activity</th><th>Duration</th><th>Heart Rate</th><th>Body Temp</th><th>BMI</th><th>Calories</th></tr>
              </thead>
              <tbody>
                {filtered.map((p,i) => (
                  <tr key={p.id}>
                    <td style={{ color:'rgba(255,255,255,0.18)', fontSize:11 }}>{i+1}</td>
                    <td>
                      <p style={{ margin:0, fontWeight:600, color:'rgba(255,255,255,0.68)', fontSize:13 }}>{p.date}</p>
                      <p style={{ margin:0, fontSize:11, color:'rgba(255,255,255,0.26)' }}>{p.time}</p>
                    </td>
                    <td>
                      <span style={{ display:'inline-flex', alignItems:'center', fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20, color:'#fff', background:getActivityColor(p.activity) }}>
                        {p.activity}
                      </span>
                    </td>
                    <td style={{ color:'rgba(255,255,255,0.42)', fontSize:13 }}>{p.duration} min</td>
                    <td>
                      <span style={{ fontWeight:700, color:'rgba(255,255,255,0.68)' }}>{p.hr}</span>
                      <span style={{ fontSize:11, color:'rgba(255,255,255,0.24)' }}> bpm</span>
                    </td>
                    <td style={{ color:'rgba(255,255,255,0.42)', fontSize:13 }}>{p.bodyTemp ? `${p.bodyTemp}°C` : '37.0°C'}</td>
                    <td>
                      <span style={{ fontSize:12, fontWeight:800, color:p.bmi<18.5?'#5CE1E6':p.bmi<25?'#34D399':p.bmi<30?'#f5c842':'#f87171' }}>
                        {p.bmi}
                      </span>
                    </td>
                    <td>
                      <span className="badge-accent">🔥 {p.calories}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign:'center', padding:'56px 0' }}>
            <p style={{ fontSize:36, marginBottom:10 }}>🔍</p>
            <p style={{ fontWeight:700, color:'rgba(255,255,255,0.52)', marginBottom:4 }}>No results found</p>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.24)' }}>Try adjusting your search or filter.</p>
          </div>
        )}
        {filtered.length > 0 && (
          <p style={{ fontSize:11, color:'rgba(255,255,255,0.22)', textAlign:'right', marginTop:12 }}>{filtered.length} of {predictions.length} records</p>
        )}
      </div>
    </div>
  );
}
