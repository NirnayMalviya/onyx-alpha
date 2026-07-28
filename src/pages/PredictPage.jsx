import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calcBMR, calcTDEE, calcGoalCalories, ACTIVITIES, ACTIVITY_LEVELS, getBurnSuggestions, getPostWorkoutMeals, GOALS_LIST } from '../utils/predict';
import { Zap, Flame, Activity, Thermometer, Save, RefreshCw, Target, TrendingDown, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const DEFAULTS = { age:24, weight:72, height:178, duration:45, heartRate:135, bodyTemp:37.2, activity:'Running', gender:'Male', activityLevel:'Moderate', fitnessGoal:'Maintain Weight' };

const ML_API_URL = import.meta.env.VITE_ML_API_URL || 'http://localhost:8000';

// Express backend runs on a different port than the Vite dev server —
// same reasoning as ML_API_URL above.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Call Flask ML API for calorie prediction
async function predictWithML(form) {
  const response = await fetch(`${ML_API_URL}/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      age:        form.age,
      gender:     form.gender,
      height_cm:  form.height,
      weight_kg:  form.weight,
      duration_min: form.duration,
      heart_rate: form.heartRate,
      body_temp:  form.bodyTemp,
      activity:   form.activity,
      activity_level: form.activityLevel,
    }),
  });
  if (!response.ok) throw new Error('ML API error');
  return await response.json();
}

// BMI helpers (kept local — no formula dependency)
function getBMI(weight, height) {
  const bmi = weight / ((height / 100) ** 2);
  let cat = 'Normal';
  if (bmi < 18.5) cat = 'Underweight';
  else if (bmi < 25) cat = 'Normal';
  else if (bmi < 30) cat = 'Overweight';
  else cat = 'Obese';
  return { bmi: bmi.toFixed(1), bmiCategory: cat };
}

function getZoneAndIntensity(hr, age) {
  const maxHR = 220 - age;
  const pct   = Math.round((hr / maxHR) * 100);
  let zone = 'Warm-up', intensity = 'Low';
  if (pct >= 90)      { zone = 'VO2 Max';  intensity = 'Max'; }
  else if (pct >= 70) { zone = 'Cardio';   intensity = 'High'; }
  else if (pct >= 60) { zone = 'Fat Burn'; intensity = 'Moderate'; }
  return { zone, intensity, hrPercent: pct };
}

export function PredictPage() {
  const { user, addPrediction, goalCalories, todayCalories } = useApp();
  const [form,    setForm]   = useState(DEFAULTS);
  const [result,  setResult] = useState(null);
  const [loading, setLoading]= useState(false);
  const [saving,  setSaving] = useState(false);
  const [saved,   setSaved]  = useState(false);
  const [mlError, setMlError]= useState(false);

  function set(k,v) { setForm(p=>({...p,[k]:v})); }

  async function handlePredict(e) {
    e.preventDefault();
    setLoading(true); setSaved(false); setMlError(false);

    try {
      // Call ML API
      const mlResult = await predictWithML(form);
      const calories = Math.round(mlResult.calories_burned);

      // Local helpers (BMI, zone — no formula calories)
      const { bmi, bmiCategory } = getBMI(form.weight, form.height);
      const { zone, intensity, hrPercent } = getZoneAndIntensity(form.heartRate, form.age);
      const bmr  = Math.round(calcBMR(form));
      const tdee = calcTDEE(bmr, form.activityLevel);
      const goals = calcGoalCalories(tdee, form.fitnessGoal);

      setResult({
        calories, bmi, bmiCategory, zone, intensity, hrPercent,
        bmr, tdee, ...goals, ...form,
        mlConfidence: mlResult.confidence || null,
        modelUsed: mlResult.model || 'XGBoost',
      });
    } catch (err) {
      setMlError(true);
      toast.error('ML server not reachable. Start Flask API on port 8000.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!result || saving) return;
    setSaving(true);
    const localEntry = {
      date: new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),
      time: new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),
      activity: form.activity, duration: form.duration,
      hr: form.heartRate, bodyTemp: form.bodyTemp,
      calories: result.calories, bmi: result.bmi,
      weight: form.weight, age: form.age,
    };

    try {
      // Persist to the backend so the dashboard's real stats (Active Minutes,
      // This Week graph) can pick this workout up. We pass the already-computed
      // ML result values through so what's stored matches what's shown here —
      // the backend will only recalculate if these are omitted.
      const res = await fetch(`${API_URL}/api/predictions`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {}),
        },
        body: JSON.stringify({
          age: form.age, weight: form.weight, height: form.height,
          duration: form.duration, heartRate: form.heartRate, bodyTemp: form.bodyTemp,
          activity: form.activity, gender: form.gender,
          activityLevel: form.activityLevel, fitnessGoal: form.fitnessGoal,
          calories: result.calories, bmi: result.bmi, tdee: result.tdee,
          maintenanceCal: result.maintenance, deficitCal: result.deficit, surplusCal: result.surplus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Save failed');

      addPrediction(localEntry); // updates local list + triggers dashboard stats refresh
      setSaved(true);
      toast.success(`${result.calories} kcal saved! 💾`);
    } catch (err) {
      console.error('Save to server failed:', err);
      // Fall back to local-only save so the user doesn't lose their result,
      // but let them know it didn't sync to the dashboard.
      addPrediction(localEntry);
      setSaved(true);
      toast.error('Saved locally, but syncing to server failed. Dashboard totals may be out of date.');
    } finally {
      setSaving(false);
    }
  }

  const remaining = Math.max(0, goalCalories - (todayCalories || 487) - (result?.calories || 0));
  const burns = result ? getBurnSuggestions(remaining) : [];
  const meals = getPostWorkoutMeals();
  const IC = { Low:'#34D399', Moderate:'#f5c842', High:'#f97316', Max:'#ef4444' };
  const ZC = { 'Warm-up':'rgba(255,255,255,0.40)', 'Fat Burn':'#34D399', Cardio:'#f5c842', 'VO2 Max':'#ef4444' };

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h1 className="page-title">AI Calorie Prediction</h1>
        <p className="page-sub">Predict calories burned using our trained ML model + get personalized daily calorie targets.</p>
      </div>

      {/* ML Model badge */}
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
        <span style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(123,140,255,0.10)', border:'1px solid rgba(123,140,255,0.25)', borderRadius:20, padding:'5px 12px', fontSize:11, fontWeight:700, color:'#7B8CFF' }}>
          🤖 Powered by XGBoost ML Model
        </span>
        <span style={{ fontSize:11, color:'rgba(255,255,255,0.28)' }}>Real AI prediction — not a formula</span>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        {/* LEFT: Form */}
        <div className="card">
          <div className="section-header">
            <span className="section-title">Workout Details</span>
            <button type="button" onClick={()=>{setForm(DEFAULTS);setResult(null);setSaved(false);setMlError(false);}} style={{ fontSize:11,color:'rgba(255,255,255,0.28)',background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4,fontFamily:'inherit' }}>
              <RefreshCw size={10}/> Reset
            </button>
          </div>

          <form onSubmit={handlePredict}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:12 }}>
              {[['Age','age','number'],['Gender','gender','select'],['Height (cm)','height','number'],['Weight (kg)','weight','number'],['Duration (min)','duration','number'],['Heart Rate (bpm)','heartRate','number'],['Body Temp (°C)','bodyTemp','number']].map(([label,key,type]) => (
                <div key={key}>
                  <label className="form-label">{label}</label>
                  {type==='select'
                    ? <select className="form-control" value={form[key]} onChange={e=>set(key,e.target.value)}><option>Male</option><option>Female</option></select>
                    : <input className="form-control" type={type} step={key==='bodyTemp'?'0.1':undefined} value={form[key]} onChange={e=>set(key,type==='number'?+e.target.value:e.target.value)}/>}
                </div>
              ))}
              <div>
                <label className="form-label">Activity Type</label>
                <select className="form-control" value={form.activity} onChange={e=>set('activity',e.target.value)}>
                  {ACTIVITIES.map(a=><option key={a}>{a}</option>)}
                </select>
              </div>
            </div>

            <div style={{ background:'rgba(123,140,255,0.05)', border:'1px solid rgba(123,140,255,0.12)', borderRadius:10, padding:'12px 14px', marginBottom:12 }}>
              <p style={{ fontSize:10, fontWeight:700, color:'#7B8CFF', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>Goal & Activity Level</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                <div>
                  <label className="form-label">Fitness Goal</label>
                  <select className="form-control" value={form.fitnessGoal} onChange={e=>set('fitnessGoal',e.target.value)}>
                    {GOALS_LIST.map(g=><option key={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Activity Level</label>
                  <select className="form-control" value={form.activityLevel} onChange={e=>set('activityLevel',e.target.value)}>
                    {ACTIVITY_LEVELS.map(l=><option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* HR slider */}
            <div style={{ marginBottom:14, padding:'12px 14px', background:'rgba(255,255,255,0.03)', borderRadius:10, border:'1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                <span style={{ fontSize:11, color:'rgba(255,255,255,0.38)', fontWeight:600 }}>Heart Rate Intensity</span>
                <span style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.70)' }}>{form.heartRate} bpm</span>
              </div>
              <input type="range" min={50} max={200} value={form.heartRate}
                onChange={e=>set('heartRate',+e.target.value)}
                style={{ width:'100%', accentColor:'#7B8CFF', cursor:'pointer' }}/>
              <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                {['50','100','150','200'].map(v=><span key={v} style={{fontSize:9,color:'rgba(255,255,255,0.22)'}}>{v}</span>)}
              </div>
            </div>

            {/* Error state */}
            {mlError && (
              <div style={{ background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:10, padding:'10px 14px', marginBottom:12 }}>
                <p style={{ fontSize:12, color:'#ef4444', fontWeight:600, margin:0 }}>⚠️ ML server not running</p>
                <p style={{ fontSize:11, color:'rgba(255,255,255,0.40)', margin:'4px 0 0' }}>Start Flask API: <code style={{color:'#7B8CFF'}}>python app.py</code> in your ml folder</p>
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width:'100%', padding:'13px', fontSize:14, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }} disabled={loading}>
              {loading ? <><Spin/> Running ML Model...</> : <><Zap size={15}/> Predict + Calculate Goals</>}
            </button>
          </form>
        </div>

        {/* RIGHT: Results */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {!result && !loading && (
            <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12, padding:40, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.05)', borderRadius:16 }}>
              <span style={{ fontSize:40 }}>⚡</span>
              <p style={{ fontSize:15, fontWeight:700, color:'rgba(255,255,255,0.55)', textAlign:'center' }}>Ready to Predict</p>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.28)', textAlign:'center', maxWidth:200 }}>Fill in your details and click Predict to get AI-powered results + calorie targets.</p>
            </div>
          )}

          {result && (
            <>
              {/* Calories burned hero */}
              <div style={{ background:'linear-gradient(145deg,rgba(123,140,255,0.10),rgba(92,225,230,0.05))', border:'1px solid rgba(123,140,255,0.20)', borderRadius:16, padding:'20px 22px', boxShadow:'0 0 40px rgba(123,140,255,0.12)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
                  <span style={{ fontSize:10, fontWeight:800, color:'rgba(123,140,255,0.72)', textTransform:'uppercase', letterSpacing:'0.08em' }}>Calories Burned</span>
                  <div style={{ flex:1 }}/>
                  {result.mlConfidence && (
                    <span style={{ fontSize:10, color:'#34D399', fontWeight:700, background:'rgba(52,211,153,0.10)', border:'1px solid rgba(52,211,153,0.20)', borderRadius:20, padding:'2px 8px' }}>
                      🎯 {result.mlConfidence}% confidence
                    </span>
                  )}
                  {!saved
                    ? <button className="btn-secondary btn-sm" onClick={handleSave} disabled={saving}>
                        {saving ? <><Spin/> Saving...</> : <><Save size={11}/> Save</>}
                      </button>
                    : <span className="badge-emerald">✓ Saved</span>}
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                  <div style={{ width:56, height:56, borderRadius:14, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 24px rgba(123,140,255,0.45)', flexShrink:0 }}>
                    <Flame size={26} style={{ fill:'#fff', color:'#fff' }}/>
                  </div>
                  <div>
                    <div style={{ fontSize:46, fontWeight:900, letterSpacing:'-2px', lineHeight:1, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                      {result.calories}
                    </div>
                    <div style={{ fontSize:13, color:'rgba(255,255,255,0.50)', fontWeight:600, marginTop:2 }}>kcal burned this session</div>
                  </div>
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:14 }}>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, padding:'4px 9px', fontSize:11, fontWeight:600, color:'rgba(255,255,255,0.55)' }}>
                    <Activity size={10}/> BMI {result.bmi} · {result.bmiCategory}
                  </span>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:`${IC[result.intensity]}18`, border:`1px solid ${IC[result.intensity]}30`, borderRadius:8, padding:'4px 9px', fontSize:11, fontWeight:700, color:IC[result.intensity] }}>
                    ⚡ {result.intensity}
                  </span>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:8, padding:'4px 9px', fontSize:11, fontWeight:700, color:ZC[result.zone]||'rgba(255,255,255,0.5)' }}>
                    ❤️ {result.zone}
                  </span>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:8, padding:'4px 9px', fontSize:11, fontWeight:600, color:'rgba(255,255,255,0.45)' }}>
                    <Thermometer size={10}/> {result.hrPercent}% max HR
                  </span>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(123,140,255,0.08)', border:'1px solid rgba(123,140,255,0.18)', borderRadius:8, padding:'4px 9px', fontSize:11, fontWeight:700, color:'#7B8CFF' }}>
                    🤖 {result.modelUsed}
                  </span>
                </div>
              </div>

              {/* 3 Goal Cards */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
                {[
                  { label:'Maintenance', value:result.maintenance, color:'#5CE1E6', icon:'⚖️', desc:'TDEE calories' },
                  { label:'Fat Loss',    value:result.deficit,     color:'#34D399', icon:'🔥', desc:'-500 kcal/day' },
                  { label:'Muscle Gain', value:result.surplus,     color:'#f5c842', icon:'💪', desc:'+300 kcal/day' },
                ].map((g,i) => {
                  const isSelected = (g.label==='Maintenance'&&form.fitnessGoal==='Maintain Weight')||(g.label==='Fat Loss'&&form.fitnessGoal.includes('Lose'))||(g.label==='Muscle Gain'&&form.fitnessGoal.includes('Gain'));
                  return (
                    <div key={i} style={{ background:isSelected?`${g.color}12`:'rgba(255,255,255,0.03)', border:isSelected?`1px solid ${g.color}35`:'1px solid rgba(255,255,255,0.06)', borderRadius:12, padding:'12px 14px', textAlign:'center', boxShadow:isSelected?`0 0 16px ${g.color}18`:'none', transition:'all 0.2s' }}>
                      <div style={{ fontSize:18, marginBottom:6 }}>{g.icon}</div>
                      <div style={{ fontSize:20, fontWeight:900, color:g.color, letterSpacing:'-0.5px' }}>{g.value?.toLocaleString()}</div>
                      <div style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.50)', margin:'3px 0 2px' }}>{g.label}</div>
                      <div style={{ fontSize:9, color:'rgba(255,255,255,0.28)' }}>{g.desc}</div>
                      {isSelected && <div style={{ marginTop:6, fontSize:9, fontWeight:800, color:g.color, background:`${g.color}15`, border:`1px solid ${g.color}25`, borderRadius:20, padding:'2px 8px', display:'inline-block' }}>YOUR GOAL</div>}
                    </div>
                  );
                })}
              </div>

              {/* BMR/TDEE info */}
              <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:10, padding:'12px 14px', display:'flex', justifyContent:'space-around', textAlign:'center' }}>
                {[['BMR',`${result.bmr} kcal`,'Base metabolic rate'],['TDEE',`${result.tdee} kcal`,'Total daily expenditure'],['Activity',form.activityLevel,'Exercise level']].map(([l,v,s])=>(
                  <div key={l}>
                    <div style={{ fontSize:14, fontWeight:800, color:'rgba(255,255,255,0.75)' }}>{v}</div>
                    <div style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.38)', textTransform:'uppercase', letterSpacing:'0.06em', marginTop:2 }}>{l}</div>
                    <div style={{ fontSize:9, color:'rgba(255,255,255,0.24)' }}>{s}</div>
                  </div>
                ))}
              </div>

              {/* Burn suggestions */}
              {remaining > 0 && burns.length > 0 && (
                <div className="card-sm">
                  <div className="section-header"><span className="section-title">🏃 Burn {remaining} more kcal</span></div>
                  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    {burns.map((ex,i)=>(
                      <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'7px 12px', background:'rgba(255,255,255,0.03)', borderRadius:8 }}>
                        <span style={{ fontSize:13, color:'rgba(255,255,255,0.58)' }}>{ex.emoji} {ex.name}</span>
                        <span className="badge-accent">🔥 {ex.cal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Post-workout meals */}
              <div className="card-sm">
                <div className="section-header"><span className="section-title">🥗 Post-Workout Meals</span></div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:6 }}>
                  {meals.slice(0,6).map((m,i)=>(
                    <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, padding:'9px 6px', background:'rgba(255,255,255,0.03)', borderRadius:10, border:'1px solid rgba(255,255,255,0.05)', cursor:'pointer', transition:'all 0.2s' }}
                      onMouseEnter={e=>{e.currentTarget.style.background='rgba(123,140,255,0.08)';e.currentTarget.style.borderColor='rgba(123,140,255,0.18)';}}
                      onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.03)';e.currentTarget.style.borderColor='rgba(255,255,255,0.05)';}}>
                      <span style={{fontSize:17}}>{m.emoji}</span>
                      <span style={{fontSize:10,fontWeight:700,color:'rgba(255,255,255,0.68)',textAlign:'center',lineHeight:1.3}}>{m.name}</span>
                      <span style={{fontSize:9,color:'rgba(255,255,255,0.28)'}}>{m.cal} kcal</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`@keyframes spinAnim{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function Spin(){
  return <svg style={{animation:'spinAnim 1s linear infinite',marginRight:6}} width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity=".2"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity=".75"/></svg>;
}
