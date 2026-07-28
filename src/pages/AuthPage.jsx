import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Swords, Eye, EyeOff, Shield, Crown, User } from 'lucide-react';
import toast from 'react-hot-toast';

const DEMO_ACCOUNTS = [
  { role:'user',       name:'Arjun Kumar',   email:'user@onyxalpha.app',       label:'User Demo',        icon:User,   color:'rgba(255,255,255,0.50)' },
  { role:'admin',      name:'Priya Sharma',  email:'admin@onyxalpha.app',      label:'Admin Demo',       icon:Shield, color:'#7B8CFF' },
  { role:'superadmin', name:'Nirnay Malviya',email:'super@onyxalpha.app',      label:'Super Admin Demo', icon:Crown,  color:'#f5c842' },
];

export function AuthPage() {
  const { login } = useApp();
  const navigate  = useNavigate();
  const [mode,   setMode]   = useState('login');
  const [showPw, setShowPw] = useState(false);
  const [form,   setForm]   = useState({ name:'', email:'user@onyxalpha.app', password:'password' });
  const [loading,setLoading]= useState(false);
  function set(k,v) { setForm(p=>({...p,[k]:v})); }

  function loginAs(demo) {
    login({ name:demo.name, email:demo.email, role:demo.role, plan: demo.role==='user'?'free':'pro', goal:'muscle', age:24, weight:72, height:178, gender:'Male', calorieGoal:650 });
    toast.success(`Logged in as ${demo.label}!`);
    navigate('/onboarding');
  }

  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true);
    await new Promise(r=>setTimeout(r,800));
    const matched = DEMO_ACCOUNTS.find(d=>d.email===form.email);
    login({ name:form.name||matched?.name||'OnyxAlpha User', email:form.email, role:matched?.role||'user', plan:'free', goal:'muscle', age:24, weight:72, height:178, gender:'Male', calorieGoal:650 });
    toast.success('Welcome back!'); setLoading(false); navigate('/onboarding');
  }

  const inputStyle = { width:'100%', padding:'11px 14px', border:'1px solid rgba(255,255,255,0.10)', borderRadius:10, background:'rgba(255,255,255,0.04)', color:'rgba(255,255,255,0.88)', fontSize:14, fontFamily:'inherit', outline:'none', transition:'all 0.2s' };

  return (
    <div style={{ minHeight:'100vh', display:'flex', background:'#0B0B0F' }}>
      {/* Left panel */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:56, background:'linear-gradient(160deg,#0f0f16,#0B0B0F)', borderRight:'1px solid rgba(255,255,255,0.05)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-10%', right:'-5%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(100,80,255,0.14),transparent 70%)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'5%', left:'-5%', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(52,211,153,0.07),transparent 70%)', pointerEvents:'none' }}/>
        <div style={{ position:'relative', zIndex:1, textAlign:'center', maxWidth:400 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, marginBottom:36 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 28px rgba(123,140,255,0.50)' }}>
              <Swords size={22} style={{ fill:'#fff', color:'#fff' }}/>
            </div>
            <div style={{ textAlign:'left' }}>
              <div style={{ fontSize:26, fontWeight:900, letterSpacing:'-0.4px', color:'rgba(255,255,255,0.92)', lineHeight:1 }}>
                Onyx<span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Alpha</span>
              </div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.30)', letterSpacing:'0.15em', textTransform:'uppercase', marginTop:2 }}>AI Fitness Platform</div>
            </div>
          </div>
          <h1 style={{ fontSize:36, fontWeight:900, lineHeight:1.15, marginBottom:14, color:'rgba(255,255,255,0.90)', letterSpacing:'-0.5px' }}>
            Train Smarter.<br/>
            <span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Get Results.</span>
          </h1>
          <p style={{ fontSize:15, color:'rgba(255,255,255,0.38)', lineHeight:1.7, marginBottom:40 }}>
            AI calorie prediction, gym membership management,<br/>personalized diet plans — all in one platform.
          </p>
          <div style={{ display:'flex', justifyContent:'center', gap:36, marginBottom:40 }}>
            {[['28K+','Active Users'],['1.2M+','Predictions'],['4.9★','Rating']].map(([v,l])=>(
              <div key={l}>
                <div style={{ fontSize:22, fontWeight:900, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>{v}</div>
                <div style={{ fontSize:11, color:'rgba(255,255,255,0.28)', marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Demo accounts */}
          <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'16px 18px' }}>
            <p style={{ fontSize:10, fontWeight:800, color:'rgba(255,255,255,0.30)', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:10 }}>Quick Demo Access</p>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {DEMO_ACCOUNTS.map(d=>(
                <button key={d.role} onClick={()=>loginAs(d)}
                  style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 12px', borderRadius:9, border:`1px solid ${d.color}25`, background:`${d.color}08`, cursor:'pointer', fontFamily:'inherit', transition:'all 0.18s', textAlign:'left' }}
                  onMouseEnter={e=>{e.currentTarget.style.background=`${d.color}15`;e.currentTarget.style.transform='translateX(3px)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background=`${d.color}08`;e.currentTarget.style.transform='none';}}>
                  <d.icon size={14} style={{ color:d.color, flexShrink:0 }}/>
                  <span style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.72)' }}>{d.label}</span>
                  <span style={{ marginLeft:'auto', fontSize:10, color:d.color, fontWeight:700 }}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ width:480, display:'flex', alignItems:'center', justifyContent:'center', padding:48 }}>
        <div style={{ width:'100%', maxWidth:360 }}>
          <h2 style={{ fontSize:22, fontWeight:800, color:'rgba(255,255,255,0.90)', marginBottom:6, letterSpacing:'-0.3px' }}>
            {mode==='login'?'Welcome back':'Create account'}
          </h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.32)', marginBottom:28 }}>
            {mode==='login'?'Sign in to your OnyxAlpha account.':'Start your AI fitness journey today.'}
          </p>

          <form onSubmit={handleSubmit}>
            {mode==='register'&&(
              <div style={{ marginBottom:12 }}>
                <label className="form-label">Full Name</label>
                <input style={inputStyle} placeholder="Your name" value={form.name} onChange={e=>set('name',e.target.value)}
                  onFocus={e=>{e.target.style.borderColor='rgba(123,140,255,0.50)';e.target.style.boxShadow='0 0 0 3px rgba(123,140,255,0.10)';}}
                  onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,0.10)';e.target.style.boxShadow='none';}}/>
              </div>
            )}
            <div style={{ marginBottom:12 }}>
              <label className="form-label">Email</label>
              <input style={inputStyle} type="email" placeholder="you@example.com" value={form.email} onChange={e=>set('email',e.target.value)} required
                onFocus={e=>{e.target.style.borderColor='rgba(123,140,255,0.50)';e.target.style.boxShadow='0 0 0 3px rgba(123,140,255,0.10)';}}
                onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,0.10)';e.target.style.boxShadow='none';}}/>
            </div>
            <div style={{ marginBottom:20 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                <label className="form-label" style={{ marginBottom:0 }}>Password</label>
                {mode==='login'&&<span style={{ fontSize:12,color:'#7B8CFF',fontWeight:600,cursor:'pointer' }}>Forgot?</span>}
              </div>
              <div style={{ position:'relative' }}>
                <input style={{...inputStyle,paddingRight:40}} type={showPw?'text':'password'} placeholder="••••••••" value={form.password} onChange={e=>set('password',e.target.value)} required
                  onFocus={e=>{e.target.style.borderColor='rgba(123,140,255,0.50)';e.target.style.boxShadow='0 0 0 3px rgba(123,140,255,0.10)';}}
                  onBlur={e=>{e.target.style.borderColor='rgba(255,255,255,0.10)';e.target.style.boxShadow='none';}}/>
                <button type="button" onClick={()=>setShowPw(v=>!v)} style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.30)',padding:0 }}>
                  {showPw?<EyeOff size={14}/>:<Eye size={14}/>}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary btn-full btn-glow" disabled={loading}>
              {loading?<><Spin/>Signing in…</>:(mode==='login'?'Sign In →':'Create Account →')}
            </button>
          </form>

          <p style={{ textAlign:'center',fontSize:13,color:'rgba(255,255,255,0.30)',marginTop:18 }}>
            {mode==='login'?"No account? ":"Already have one? "}
            <span style={{ color:'#7B8CFF',fontWeight:600,cursor:'pointer' }} onClick={()=>setMode(mode==='login'?'register':'login')}>
              {mode==='login'?'Create one free':'Sign in'}
            </span>
          </p>
          <p style={{ textAlign:'center',fontSize:11,color:'rgba(255,255,255,0.18)',marginTop:20 }}>
            By continuing you agree to our <span style={{ color:'rgba(255,255,255,0.38)',cursor:'pointer' }}>Terms</span> & <span style={{ color:'rgba(255,255,255,0.38)',cursor:'pointer' }}>Privacy Policy</span>
          </p>
        </div>
      </div>
      <style>{`@keyframes spinAnim{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function Spin(){
  return <svg style={{animation:'spinAnim 1s linear infinite',marginRight:6}} width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity=".2"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity=".75"/></svg>;
}
