import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Swords, Flame, Dumbbell, Scale } from 'lucide-react';
import toast from 'react-hot-toast';

const GOALS = [
  { id:'lose',    icon:Flame,    label:'Lose Weight',  sub:'Burn calories and reduce body fat',    cal:500 },
  { id:'muscle',  icon:Dumbbell, label:'Build Muscle', sub:'Gain strength and muscle mass',        cal:650 },
  { id:'maintain',icon:Scale,    label:'Stay Active',  sub:'Maintain current fitness and energy',  cal:450 },
];

export function OnboardingPage() {
  const { completeOnboarding, user } = useApp();
  const navigate = useNavigate();
  const [step,    setStep]    = useState(1);
  const [profile, setProfile] = useState({ age:24, weight:72, height:178, gender:'Male', goal:'muscle', calorieGoal:650 });
  function set(k,v) { setProfile(p=>({...p,[k]:v})); }
  function finish() {
    completeOnboarding(profile);
    toast.success(`Welcome to OnyxAlpha, ${user?.name?.split(' ')[0]}! 🔥`);
    navigate('/dashboard');
  }
  const sel = GOALS.find(g=>g.id===profile.goal);

  return (
    <div style={{ minHeight:'100vh', background:'#0B0B0F', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:440 }}>
        {/* Logo */}
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:10, marginBottom:32 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 20px rgba(123,140,255,0.40)' }}>
            <Swords size={17} style={{ fill:'#fff', color:'#fff' }}/>
          </div>
          <span style={{ fontSize:19, fontWeight:900, letterSpacing:'-0.3px', color:'rgba(255,255,255,0.90)' }}>
            Onyx<span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Alpha</span>
          </span>
        </div>

        <div style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:20, padding:32, boxShadow:'0 20px 60px rgba(0,0,0,0.70)' }}>
          {/* Step dots */}
          <div style={{ display:'flex', gap:6, marginBottom:26 }}>
            {[1,2,3].map(d=>(
              <div key={d} style={{ height:3, borderRadius:99, transition:'all 0.3s',
                background: d<step?'linear-gradient(90deg,#7B8CFF,#5CE1E6)':d===step?'#7B8CFF':'rgba(255,255,255,0.10)',
                width: d===step?28:16 }}/>
            ))}
          </div>

          {step===1 && (
            <div className="page-enter">
              <h2 style={{ fontSize:20, fontWeight:800, color:'rgba(255,255,255,0.88)', margin:'0 0 6px' }}>About You</h2>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.34)', marginBottom:20 }}>Tell us about yourself so we can personalize your experience.</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:20 }}>
                <div><label className="form-label">Age</label><input className="form-control" type="number" value={profile.age} onChange={e=>set('age',+e.target.value)}/></div>
                <div><label className="form-label">Gender</label><select className="form-control" value={profile.gender} onChange={e=>set('gender',e.target.value)}><option>Male</option><option>Female</option></select></div>
                <div><label className="form-label">Weight (kg)</label><input className="form-control" type="number" value={profile.weight} onChange={e=>set('weight',+e.target.value)}/></div>
                <div><label className="form-label">Height (cm)</label><input className="form-control" type="number" value={profile.height} onChange={e=>set('height',+e.target.value)}/></div>
              </div>
              <button className="btn-primary btn-full" onClick={()=>setStep(2)}>Continue →</button>
            </div>
          )}

          {step===2 && (
            <div className="page-enter">
              <h2 style={{ fontSize:20, fontWeight:800, color:'rgba(255,255,255,0.88)', margin:'0 0 6px' }}>Your Fitness Goal</h2>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.34)', marginBottom:20 }}>We'll tailor every recommendation around this.</p>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:20 }}>
                {GOALS.map(g=>(
                  <button key={g.id} onClick={()=>{set('goal',g.id);set('calorieGoal',g.cal);}}
                    style={{ display:'flex', alignItems:'center', gap:12, padding:'13px 15px', borderRadius:12, border:profile.goal===g.id?'1px solid rgba(123,140,255,0.35)':'1px solid rgba(255,255,255,0.07)', background:profile.goal===g.id?'rgba(123,140,255,0.10)':'rgba(255,255,255,0.025)', cursor:'pointer', fontFamily:'inherit', textAlign:'left', transition:'all 0.18s' }}>
                    <div style={{ width:38, height:38, borderRadius:10, background:profile.goal===g.id?'rgba(123,140,255,0.18)':'rgba(255,255,255,0.05)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <g.icon size={17} style={{ color:profile.goal===g.id?'#7B8CFF':'rgba(255,255,255,0.38)' }}/>
                    </div>
                    <div>
                      <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.78)', margin:0 }}>{g.label}</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.34)', margin:0 }}>{g.sub}</p>
                    </div>
                    {profile.goal===g.id&&<div style={{ marginLeft:'auto', width:18, height:18, borderRadius:'50%', background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center' }}><svg width="9" height="9" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="#fff" strokeWidth="2"/></svg></div>}
                  </button>
                ))}
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn-ghost" onClick={()=>setStep(1)} style={{ flex:1, justifyContent:'center' }}>← Back</button>
                <button className="btn-primary" onClick={()=>setStep(3)} style={{ flex:2, justifyContent:'center' }}>Continue →</button>
              </div>
            </div>
          )}

          {step===3 && (
            <div className="page-enter">
              <h2 style={{ fontSize:20, fontWeight:800, color:'rgba(255,255,255,0.88)', margin:'0 0 6px' }}>Daily Calorie Goal</h2>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.34)', marginBottom:18 }}>Based on your profile, we recommend:</p>
              <div style={{ background:'linear-gradient(145deg,rgba(123,140,255,0.10),rgba(92,225,230,0.05))', border:'1px solid rgba(123,140,255,0.18)', borderRadius:14, padding:'18px 20px', display:'flex', alignItems:'center', gap:16, marginBottom:18, boxShadow:'0 0 28px rgba(123,140,255,0.10)' }}>
                <div style={{ width:52, height:52, borderRadius:13, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:'0 0 18px rgba(123,140,255,0.40)' }}>
                  <Flame size={24} style={{ fill:'#fff', color:'#fff' }}/>
                </div>
                <div>
                  <div style={{ fontSize:38, fontWeight:900, letterSpacing:'-1px', background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                    {sel?.cal} <span style={{ fontSize:16, fontWeight:700 }}>kcal</span>
                  </div>
                  <p style={{ fontSize:12, color:'rgba(255,255,255,0.42)', margin:0 }}>recommended daily burn goal</p>
                </div>
              </div>
              <div style={{ marginBottom:20 }}>
                <label className="form-label">Customize your target (kcal/day)</label>
                <input className="form-control" type="number" value={profile.calorieGoal} onChange={e=>set('calorieGoal',+e.target.value)}/>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button className="btn-ghost" onClick={()=>setStep(2)} style={{ flex:1, justifyContent:'center' }}>← Back</button>
                <button className="btn-primary btn-glow" onClick={finish} style={{ flex:2, justifyContent:'center' }}>🚀 Start Training</button>
              </div>
            </div>
          )}
        </div>
        <p style={{ textAlign:'center', fontSize:11, color:'rgba(255,255,255,0.18)', marginTop:16 }}>Your data is encrypted. We never sell your information.</p>
      </div>
      <style>{`@keyframes spinAnim{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
