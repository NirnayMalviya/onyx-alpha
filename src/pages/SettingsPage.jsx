import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Toggle } from '../components/ui/Badge';
import { User, Target, CreditCard, Bell, Shield, LogOut, Trash2, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const GOALS = [
  {id:'lose',    label:'Lose Weight',  sub:'Burn fat, calorie deficit'},
  {id:'muscle',  label:'Build Muscle', sub:'High protein, calorie surplus'},
  {id:'maintain',label:'Stay Active',  sub:'Balanced maintenance'},
];

function SectionLabel({ icon:Icon, label }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:7, fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.28)', textTransform:'uppercase', letterSpacing:'0.09em', marginBottom:16 }}>
      <Icon size={12}/>{label}
    </div>
  );
}

function Row({ label, sub, right }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:'1px solid rgba(255,255,255,0.04)' }}>
      <div>
        <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.72)', margin:0 }}>{label}</p>
        {sub && <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'2px 0 0' }}>{sub}</p>}
      </div>
      {right}
    </div>
  );
}

function DarkCard({ children, style={} }) {
  return (
    <div style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:16, padding:'20px 22px', boxShadow:'0 10px 30px rgba(0,0,0,0.50)', marginBottom:14, ...style }}>
      {children}
    </div>
  );
}

export function SettingsPage() {
  const { user, updateUser, logout, isPremium } = useApp();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name:user?.name||'', email:user?.email||'', age:user?.age||24, weight:user?.weight||72, height:user?.height||178, gender:user?.gender||'Male' });
  const [goal,     setGoal]    = useState(user?.goal||'muscle');
  const [calGoal,  setCalGoal] = useState(user?.calorieGoal||650);
  const [prefs, setPrefs] = useState({ pushNotifs:true, emailDigest:true, darkMode:true, weeklyReport:true, aiTips:true });

  function setP(k,v) { setProfile(p => ({...p,[k]:v})); }
  function save()    { updateUser({...profile, goal, calorieGoal:calGoal}); toast.success('Profile saved! ✅'); }
  function doLogout(){ logout(); navigate('/'); toast.success('Logged out 👋'); }

  const initials = profile.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);

  return (
    <div>
      <div style={{ marginBottom:28 }}><h1 className="page-title">Settings</h1><p className="page-sub">Manage your account, goals, and preferences.</p></div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>

        {/* LEFT */}
        <div>
          <DarkCard>
            <SectionLabel icon={User} label="Profile"/>
            {/* Avatar row */}
            <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:18, paddingBottom:16, borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ width:56, height:56, borderRadius:'50%', background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, fontWeight:800, color:'#fff', boxShadow:'0 0 20px rgba(123,140,255,0.35)' }}>{initials}</div>
              <div>
                <p style={{ fontSize:15, fontWeight:700, color:'rgba(255,255,255,0.85)', margin:0 }}>{profile.name}</p>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.36)', margin:'2px 0 6px' }}>{profile.email}</p>
                {isPremium
                  ? <span style={{ background:'rgba(245,200,66,0.12)', border:'1px solid rgba(245,200,66,0.22)', color:'#fde68a', fontSize:10, fontWeight:800, padding:'2px 8px', borderRadius:20 }}>⭐ Pro Member</span>
                  : <span style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(255,255,255,0.38)', fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:20 }}>Free Plan</span>}
              </div>
            </div>
            {/* Fields */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              <div style={{ gridColumn:'span 2' }}><label className="form-label">Full Name</label><input className="form-control" value={profile.name}   onChange={e=>setP('name',e.target.value)}/></div>
              <div style={{ gridColumn:'span 2' }}><label className="form-label">Email</label><input className="form-control" type="email" value={profile.email}  onChange={e=>setP('email',e.target.value)}/></div>
              <div><label className="form-label">Age</label><input className="form-control" type="number" value={profile.age}    onChange={e=>setP('age',+e.target.value)}/></div>
              <div><label className="form-label">Gender</label><select className="form-control" value={profile.gender} onChange={e=>setP('gender',e.target.value)}><option>Male</option><option>Female</option></select></div>
              <div><label className="form-label">Weight (kg)</label><input className="form-control" type="number" value={profile.weight}  onChange={e=>setP('weight',+e.target.value)}/></div>
              <div><label className="form-label">Height (cm)</label><input className="form-control" type="number" value={profile.height}  onChange={e=>setP('height',+e.target.value)}/></div>
            </div>
            <button className="btn-primary btn-full" style={{ marginTop:14 }} onClick={save}>Save Changes</button>
          </DarkCard>

          <DarkCard>
            <SectionLabel icon={Target} label="Fitness Goal"/>
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:14 }}>
              {GOALS.map(g => (
                <button key={g.id} onClick={() => setGoal(g.id)}
                  style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 14px', borderRadius:10, border:goal===g.id?'1px solid rgba(123,140,255,0.30)':'1px solid rgba(255,255,255,0.06)', background:goal===g.id?'rgba(123,140,255,0.10)':'rgba(255,255,255,0.02)', cursor:'pointer', textAlign:'left', fontFamily:'inherit', transition:'all 0.18s' }}>
                  <div style={{ width:14, height:14, borderRadius:'50%', border:`2px solid ${goal===g.id?'#7B8CFF':'rgba(255,255,255,0.18)'}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    {goal===g.id && <div style={{ width:6, height:6, borderRadius:'50%', background:'#7B8CFF' }}/>}
                  </div>
                  <div>
                    <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.78)', margin:0 }}>{g.label}</p>
                    <p style={{ fontSize:11, color:'rgba(255,255,255,0.34)', margin:0 }}>{g.sub}</p>
                  </div>
                </button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label className="form-label">Daily Calorie Goal (kcal)</label><input className="form-control" type="number" value={calGoal} onChange={e=>setCalGoal(+e.target.value)}/></div>
            <button className="btn-primary btn-full" onClick={save}>Update Goal</button>
          </DarkCard>
        </div>

        {/* RIGHT */}
        <div>
          <DarkCard>
            <SectionLabel icon={CreditCard} label="Subscription"/>
            <div style={{ background:isPremium?'linear-gradient(135deg,rgba(245,200,66,0.08),rgba(240,150,58,0.06))':'rgba(255,255,255,0.03)', border:isPremium?'1px solid rgba(245,200,66,0.18)':'1px solid rgba(255,255,255,0.06)', borderRadius:12, padding:'14px 16px', marginBottom:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                <span style={{ fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.78)' }}>{isPremium?'⭐ Pro Plan':'Free Plan'}</span>
                <span style={{ fontSize:10, fontWeight:700, padding:'3px 10px', borderRadius:20, background:isPremium?'rgba(245,200,66,0.12)':'rgba(255,255,255,0.06)', color:isPremium?'#fde68a':'rgba(255,255,255,0.38)', border:`1px solid ${isPremium?'rgba(245,200,66,0.22)':'rgba(255,255,255,0.08)'}` }}>Active</span>
              </div>
              <p style={{ fontSize:12, color:'rgba(255,255,255,0.32)', marginBottom: isPremium?12:14 }}>
                {isPremium ? 'Unlimited predictions · Full diet plans · PDF export · Priority support' : '5 predictions/day · Basic history · Limited AI tips'}
              </p>
              {!isPremium
                ? <button className="btn-upgrade btn-full btn-glow" onClick={() => navigate('/pricing')}>⚡ Upgrade to Pro — ₹199/mo</button>
                : <div style={{ display:'flex', gap:8 }}>
                    <button className="btn-ghost btn-full btn-sm" onClick={() => toast.success('Opening billing portal…')}>Manage Billing</button>
                    <button className="btn-ghost btn-full btn-sm" onClick={() => toast.success('Invoice downloaded!')}><Download size={11}/>Invoice</button>
                  </div>
              }
            </div>
            {isPremium && <p style={{ fontSize:11, color:'rgba(255,255,255,0.22)', textAlign:'center' }}>Next billing: May 7, 2025 · ₹199/month</p>}
          </DarkCard>

          <DarkCard>
            <SectionLabel icon={Bell} label="Preferences"/>
            {[
              ['pushNotifs',   'Push Notifications', 'Daily reminders and workout alerts'],
              ['emailDigest',  'Email Digest',        'Weekly progress report via email'],
              ['weeklyReport', 'Weekly AI Report',    'AI-generated fitness insights'],
              ['aiTips',       'AI Tips',             'Smart recommendations on dashboard'],
              ['darkMode',     'Dark Mode',           'Currently active'],
            ].map(([key,label,sub]) => (
              <Row key={key} label={label} sub={sub}
                right={<Toggle on={prefs[key]} onToggle={() => setPrefs(p => ({...p,[key]:!p[key]}))}/>}
              />
            ))}
          </DarkCard>

          <DarkCard>
            <SectionLabel icon={Shield} label="Security & Privacy"/>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <button className="btn-ghost btn-full" onClick={() => toast.success('Password reset email sent!')}>Change Password</button>
              <button className="btn-ghost btn-full" onClick={() => {
                const a = document.createElement('a');
                a.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(user, null, 2));
                a.download = 'fitai_data_export.json'; a.click();
                toast.success('Data exported!');
              }}><Download size={12}/> Export My Data</button>
            </div>
          </DarkCard>

          <DarkCard>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <button className="btn-ghost btn-full" onClick={doLogout}><LogOut size={13}/> Log Out</button>
              <button className="btn-danger btn-full" onClick={() => toast.error('Please contact support@fitai.app to delete your account.')}><Trash2 size={13}/> Delete Account</button>
            </div>
          </DarkCard>
        </div>
      </div>
    </div>
  );
}
