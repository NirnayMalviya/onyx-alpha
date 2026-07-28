import { useState } from 'react';
import { Dumbbell, Plus, Edit3, Trash2, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const INITIAL_PLANS = [
  { id:1, name:'Beginner Strength',     level:'Beginner', days:3, category:'Strength',  exercises:12, assigned:8,  active:true  },
  { id:2, name:'HIIT Fat Burner',       level:'Intermediate', days:4, category:'Cardio', exercises:16, assigned:14, active:true  },
  { id:3, name:'Elite Power Program',   level:'Advanced', days:5, category:'Strength',  exercises:22, assigned:5,  active:true  },
  { id:4, name:'Yoga & Flexibility',    level:'Beginner', days:3, category:'Flexibility',exercises:10, assigned:11, active:false },
  { id:5, name:'Swimming Endurance',    level:'Intermediate', days:3, category:'Cardio', exercises:8,  assigned:4,  active:true  },
];

const SAMPLE_EXERCISES = {
  Strength:    ['Bench Press','Squat','Deadlift','Shoulder Press','Pull-ups','Rows','Lunges','Plank'],
  Cardio:      ['Burpees','Jump Rope','Mountain Climbers','Box Jumps','Sprint Intervals','Cycling'],
  Flexibility: ['Downward Dog','Warrior Pose','Child Pose','Pigeon Pose','Hip Flexor Stretch'],
};

export function AdminWorkouts() {
  const [plans, setPlans]   = useState(INITIAL_PLANS);
  const [modal, setModal]   = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm]     = useState({ name:'', level:'Beginner', days:3, category:'Strength' });

  function openCreate() { setEditing(null); setForm({ name:'', level:'Beginner', days:3, category:'Strength' }); setModal(true); }
  function openEdit(p)  { setEditing(p); setForm({ name:p.name, level:p.level, days:p.days, category:p.category }); setModal(true); }

  function handleSave() {
    if (!form.name.trim()) { toast.error('Plan name required!'); return; }
    if (editing) {
      setPlans(prev => prev.map(p => p.id===editing.id ? { ...p, ...form } : p));
      toast.success('Workout plan updated!');
    } else {
      setPlans(prev => [...prev, { id:Date.now(), ...form, exercises:0, assigned:0, active:true }]);
      toast.success('New workout plan created!');
    }
    setModal(false);
  }

  function toggleActive(id) {
    setPlans(prev => prev.map(p => p.id===id ? { ...p, active:!p.active } : p));
    toast.success('Plan status updated');
  }

  function deletePlan(id, name) {
    if (confirm(`Delete "${name}"?`)) { setPlans(prev => prev.filter(p=>p.id!==id)); toast.success('Plan deleted'); }
  }

  const LEVEL_COLOR = { Beginner:'#34D399', Intermediate:'#f5c842', Advanced:'#ef4444' };
  const CAT_COLOR   = { Strength:'#7B8CFF', Cardio:'#f97316', Flexibility:'#5CE1E6' };

  return (
    <div>
      <div style={{ marginBottom:28, display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div><h1 className="page-title">Workout Plans</h1><p className="page-sub">Create and manage workout programs for your members.</p></div>
        <button className="btn-primary" onClick={openCreate}><Plus size={13}/> New Plan</button>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:22 }}>
        {[{l:'Total Plans',v:plans.length,c:'#7B8CFF'},{l:'Active Plans',v:plans.filter(p=>p.active).length,c:'#34D399'},{l:'Total Assigned',v:plans.reduce((s,p)=>s+p.assigned,0),c:'#f5c842'},{l:'Categories',v:new Set(plans.map(p=>p.category)).size,c:'#5CE1E6'}].map((s,i)=>(
          <div key={i} className="card-sm">
            <p style={{ fontSize:10, fontWeight:700, color:'rgba(255,255,255,0.28)', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 6px' }}>{s.l}</p>
            <p style={{ fontSize:22, fontWeight:800, color:s.c, margin:0, letterSpacing:'-0.3px' }}>{s.v}</p>
          </div>
        ))}
      </div>

      {/* Plans grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
        {plans.map(p=>(
          <div key={p.id} className="card" style={{ opacity:p.active?1:0.6 }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:38, height:38, borderRadius:10, background:`${CAT_COLOR[p.category]}18`, border:`1px solid ${CAT_COLOR[p.category]}30`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Dumbbell size={17} style={{ color:CAT_COLOR[p.category] }}/>
                </div>
                <div>
                  <p style={{ fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.85)', margin:0 }}>{p.name}</p>
                  <div style={{ display:'flex', gap:5, marginTop:4 }}>
                    <span style={{ fontSize:10, fontWeight:700, padding:'1px 7px', borderRadius:20, background:`${LEVEL_COLOR[p.level]}15`, color:LEVEL_COLOR[p.level] }}>{p.level}</span>
                    <span style={{ fontSize:10, fontWeight:700, padding:'1px 7px', borderRadius:20, background:`${CAT_COLOR[p.category]}15`, color:CAT_COLOR[p.category] }}>{p.category}</span>
                  </div>
                </div>
              </div>
              <div style={{ display:'flex', gap:5 }}>
                <button onClick={()=>toggleActive(p.id)} style={{ padding:'5px 10px', borderRadius:7, border:`1px solid ${p.active?'rgba(52,211,153,0.25)':'rgba(255,255,255,0.10)'}`, background:p.active?'rgba(52,211,153,0.10)':'rgba(255,255,255,0.04)', color:p.active?'#34D399':'rgba(255,255,255,0.40)', fontSize:11, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                  {p.active?'Active':'Inactive'}
                </button>
                <button onClick={()=>openEdit(p)} style={{ padding:'5px 8px', borderRadius:7, border:'1px solid rgba(255,255,255,0.10)', background:'rgba(255,255,255,0.04)', color:'rgba(255,255,255,0.50)', cursor:'pointer', fontFamily:'inherit' }}><Edit3 size={12}/></button>
                <button onClick={()=>deletePlan(p.id,p.name)} style={{ padding:'5px 8px', borderRadius:7, border:'1px solid rgba(239,68,68,0.20)', background:'rgba(239,68,68,0.08)', color:'#f87171', cursor:'pointer', fontFamily:'inherit' }}><Trash2 size={12}/></button>
              </div>
            </div>
            <div style={{ display:'flex', gap:14 }}>
              {[['📅 Days/week',p.days],['💪 Exercises',p.exercises],['👥 Assigned',p.assigned]].map(([l,v])=>(
                <div key={l}>
                  <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'0 0 2px' }}>{l}</p>
                  <p style={{ fontSize:16, fontWeight:800, color:'rgba(255,255,255,0.75)', margin:0 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.70)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999 }}>
          <div style={{ background:'linear-gradient(145deg,#14151c,#0f0f14)', border:'1px solid rgba(255,255,255,0.10)', borderRadius:20, padding:32, width:420, boxShadow:'0 20px 60px rgba(0,0,0,0.70)' }}>
            <h2 style={{ fontSize:18, fontWeight:800, color:'rgba(255,255,255,0.88)', marginBottom:20 }}>{editing?'Edit Plan':'Create New Plan'}</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              <div><label className="form-label">Plan Name</label><input className="form-control" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="e.g. Beginner Strength"/></div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                <div><label className="form-label">Level</label>
                  <select className="form-control" value={form.level} onChange={e=>setForm(p=>({...p,level:e.target.value}))}>
                    {['Beginner','Intermediate','Advanced'].map(l=><option key={l}>{l}</option>)}
                  </select>
                </div>
                <div><label className="form-label">Category</label>
                  <select className="form-control" value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))}>
                    {['Strength','Cardio','Flexibility'].map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div><label className="form-label">Days per Week</label>
                <input className="form-control" type="number" min={1} max={7} value={form.days} onChange={e=>setForm(p=>({...p,days:+e.target.value}))}/>
              </div>
            </div>
            <div style={{ display:'flex', gap:10, marginTop:22 }}>
              <button className="btn-ghost" style={{ flex:1, justifyContent:'center' }} onClick={()=>setModal(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex:2, justifyContent:'center' }} onClick={handleSave}><Check size={13}/> {editing?'Save Changes':'Create Plan'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
