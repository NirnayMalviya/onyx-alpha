import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DIET_PLANS, FOOD_DB } from '../utils/data';
import { Lock, Zap, Download, Search } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

const MEAL_LABELS = { breakfast:'🌅 Breakfast', lunch:'☀️ Lunch', snacks:'🍎 Snacks', dinner:'🌙 Dinner' };

function FoodItem({ item }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 12px', borderRadius:10, border:'1px solid rgba(255,255,255,0.05)', background:'rgba(255,255,255,0.025)', transition:'all 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(123,140,255,0.22)'; e.currentTarget.style.background='rgba(123,140,255,0.06)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'; e.currentTarget.style.background='rgba(255,255,255,0.025)'; }}>
      <span style={{ fontSize:22, width:36, textAlign:'center', flexShrink:0 }}>{item.emoji}</span>
      <div style={{ flex:1 }}>
        <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.78)', margin:0 }}>{item.name}</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginTop:4 }}>
          <span style={{ fontSize:10, fontWeight:800, background:'rgba(245,200,66,0.12)', border:'1px solid rgba(245,200,66,0.20)', color:'#fde68a', padding:'2px 7px', borderRadius:20 }}>{item.cal} kcal</span>
          {[['P',item.protein,'rgba(123,140,255,0.60)'],['C',item.carbs,'rgba(92,225,230,0.55)'],['F',item.fat,'rgba(251,146,60,0.55)']].map(([l,v,c]) => (
            <span key={l} style={{ fontSize:10, fontWeight:700, background:`${c}22`, border:`1px solid ${c}55`, color:c, padding:'2px 6px', borderRadius:20 }}>{l}: {v}g</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DietPage() {
  const { isPremium, user } = useApp();
  const navigate = useNavigate();
  const [tab,       setTab]       = useState('plan');
  const [search,    setSearch]    = useState('');
  const [catFilter, setCatFilter] = useState('All');

  const goalKey  = user?.goal || 'muscle';
  const plan     = DIET_PLANS[goalKey];
  const CATS     = ['All', ...new Set(FOOD_DB.map(f => f.category))];
  const foods    = FOOD_DB.filter(f =>
    (!search || f.name.toLowerCase().includes(search.toLowerCase()) || f.category.toLowerCase().includes(search.toLowerCase())) &&
    (catFilter === 'All' || f.category === catFilter)
  );
  const totalCal = Object.values(plan.meals).flat().reduce((s,i) => s+i.cal, 0);

  const tabBtn = (id, lbl) => (
    <button onClick={() => setTab(id)} style={{ padding:'7px 18px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer', border:'none', fontFamily:'inherit', transition:'all 0.2s', background:tab===id?'rgba(255,255,255,0.08)':'transparent', color:tab===id?'rgba(255,255,255,0.82)':'rgba(255,255,255,0.36)' }}>{lbl}</button>
  );

  const catChip = (c) => (
    <button key={c} onClick={() => setCatFilter(c)} style={{ padding:'5px 11px', borderRadius:7, fontSize:11, fontWeight:600, cursor:'pointer', border:'none', fontFamily:'inherit', transition:'all 0.18s', background:catFilter===c?'rgba(123,140,255,0.16)':'rgba(255,255,255,0.04)', color:catFilter===c?'#a0aaff':'rgba(255,255,255,0.38)', outline:catFilter===c?'1px solid rgba(123,140,255,0.25)':'none' }}>{c}</button>
  );

  return (
    <div>
      <div style={{ marginBottom:24, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div><h1 className="page-title">Diet Plans</h1><p className="page-sub">AI-curated meal plans personalized to your fitness goal.</p></div>
        {!isPremium && <button className="btn-upgrade btn-glow" onClick={() => navigate('/pricing')}><Zap size={13} style={{fill:'#0B0B0F'}}/>Unlock Premium</button>}
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:2, background:'rgba(255,255,255,0.04)', padding:4, borderRadius:12, marginBottom:22, width:'fit-content', border:'1px solid rgba(255,255,255,0.06)' }}>
        {tabBtn('plan','My Plan')}
        {tabBtn('foods','Food Database')}
      </div>

      {tab === 'plan' && (
        <>
          {/* Banner */}
          <div style={{ background:'linear-gradient(135deg,rgba(123,140,255,0.18),rgba(92,225,230,0.08))', border:'1px solid rgba(123,140,255,0.20)', borderRadius:16, padding:'22px 26px', marginBottom:18, position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', right:24, top:'50%', transform:'translateY(-50%)', fontSize:72, opacity:0.12 }}>{plan.emoji}</div>
            <div style={{ position:'relative', zIndex:1 }}>
              <span style={{ fontSize:10, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.10em', color:'rgba(123,140,255,0.72)' }}>
                {goalKey==='lose'?'Weight Loss':goalKey==='muscle'?'Muscle Building':'Maintenance'}
              </span>
              <h2 style={{ fontSize:20, fontWeight:800, color:'rgba(255,255,255,0.88)', margin:'6px 0 6px', letterSpacing:'-0.2px' }}>{plan.label}</h2>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.40)', marginBottom:14 }}>{plan.description}</p>
              <div style={{ display:'flex', gap:28 }}>
                <div>
                  <p style={{ fontSize:24, fontWeight:900, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', margin:0 }}>{plan.targetCal}</p>
                  <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:0 }}>Target kcal/day</p>
                </div>
                <div>
                  <p style={{ fontSize:24, fontWeight:900, color:'rgba(255,255,255,0.65)', margin:0 }}>{totalCal}</p>
                  <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:0 }}>Plan kcal/day</p>
                </div>
              </div>
            </div>
          </div>

          {!isPremium ? (
            <div style={{ position:'relative', borderRadius:16, overflow:'hidden' }}>
              <div style={{ filter:'blur(5px)', pointerEvents:'none', userSelect:'none' }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                  {Object.entries(plan.meals).map(([meal,items]) => (
                    <div key={meal} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:16, padding:'18px 20px' }}>
                      <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.55)', marginBottom:10 }}>{MEAL_LABELS[meal]}</p>
                      <div style={{ display:'flex', flexDirection:'column', gap:6 }}>{items.map((item,i) => <FoodItem key={i} item={item}/>)}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="locked-overlay">
                <div style={{ width:52, height:52, borderRadius:'50%', background:'rgba(123,140,255,0.12)', border:'1px solid rgba(123,140,255,0.24)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 20px rgba(123,140,255,0.20)' }}>
                  <Lock size={22} style={{ color:'#7B8CFF' }}/>
                </div>
                <div style={{ textAlign:'center' }}>
                  <p style={{ fontSize:17, fontWeight:800, color:'rgba(255,255,255,0.88)', margin:'0 0 6px' }}>Unlock Your AI Diet Plan</p>
                  <p style={{ fontSize:13, color:'rgba(255,255,255,0.36)', margin:'0 0 18px' }}>Full meal plans, shopping lists & PDF download.</p>
                  <button className="btn-primary btn-glow" onClick={() => navigate('/pricing')} style={{ padding:'11px 24px' }}>
                    <Zap size={14} style={{fill:'#fff'}}/> Upgrade Now — From ₹99/mo
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:10 }}>
                <button className="btn-ghost btn-sm" onClick={() => toast.success('Downloading PDF meal plan…')}><Download size={12}/> Download PDF</button>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                {Object.entries(plan.meals).map(([meal,items]) => {
                  const mc = items.reduce((s,i) => s+i.cal, 0);
                  return (
                    <div key={meal} className="card">
                      <div className="section-header">
                        <span className="section-title">{MEAL_LABELS[meal]}</span>
                        <span className="badge-gold">{mc} kcal</span>
                      </div>
                      <div style={{ display:'flex', flexDirection:'column', gap:6 }}>{items.map((item,i) => <FoodItem key={i} item={item}/>)}</div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      {tab === 'foods' && (
        <>
          <div className="card" style={{ marginBottom:14 }}>
            <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
              <div style={{ position:'relative', flex:1, minWidth:200 }}>
                <Search size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.28)' }}/>
                <input className="form-control" placeholder="Search food (e.g. chicken, dal, banana)…" value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft:34 }}/>
              </div>
              <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>{CATS.map(catChip)}</div>
            </div>
          </div>
          <div className="card">
            <div className="section-header">
              <span className="section-title">Food Calorie Database</span>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.24)' }}>{foods.length} items</span>
            </div>
            <div style={{ overflowX:'auto' }}>
              <table className="data-table">
                <thead><tr><th>Food Item</th><th>Category</th><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr></thead>
                <tbody>
                  {foods.map((f,i) => (
                    <tr key={i}>
                      <td style={{ color:'rgba(255,255,255,0.72)', fontWeight:600 }}>{f.name}</td>
                      <td><span className="badge-slate">{f.category}</span></td>
                      <td><span style={{ fontWeight:800, color:'#fde68a' }}>{f.cal}</span><span style={{fontSize:10,color:'rgba(255,255,255,0.24)'}}> kcal</span></td>
                      <td><span style={{ fontWeight:700, color:'#a0aaff' }}>{f.protein}g</span></td>
                      <td><span style={{ fontWeight:700, color:'#5CE1E6' }}>{f.carbs}g</span></td>
                      <td><span style={{ fontWeight:700, color:'rgba(251,146,60,0.80)' }}>{f.fat}g</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
