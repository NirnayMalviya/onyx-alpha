import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Check, Star, Dumbbell, Zap, Heart, Crown } from 'lucide-react';
import toast from 'react-hot-toast';

const GYM_PLANS = [
  {
    id: 'strength',
    name: 'Strength Only',
    price: '₹1,000',
    priceNum: 1000,
    period: '/month',
    icon: Dumbbell,
    color: '#5CE1E6',
    description: 'Perfect for beginners focused on building strength.',
    features: [
      { t:'Weight training access',    y:true  },
      { t:'Basic workout plan',        y:true  },
      { t:'Gym equipment access',      y:true  },
      { t:'Locker room access',        y:true  },
      { t:'Cardio machines',           y:false },
      { t:'Fat loss programs',         y:false },
      { t:'Personal trainer',          y:false },
      { t:'AI recommendations',        y:false },
    ],
  },
  {
    id: 'cardio',
    name: 'Cardio + Strength',
    price: '₹2,200',
    priceNum: 2200,
    period: '/month',
    icon: Heart,
    color: '#7B8CFF',
    popular: true,
    description: 'Most popular — best balance of cardio and strength.',
    features: [
      { t:'Everything in Strength',    y:true  },
      { t:'Cardio machines access',    y:true  },
      { t:'Fat loss programs',         y:true  },
      { t:'Weekly progress tracking',  y:true  },
      { t:'Group fitness classes',     y:true  },
      { t:'Nutrition guidance',        y:true  },
      { t:'Personal trainer',          y:false },
      { t:'AI recommendations',        y:false },
    ],
  },
  {
    id: 'elite',
    name: 'Elite Fitness',
    price: '₹4,999',
    priceNum: 4999,
    period: '/month',
    icon: Crown,
    color: '#f5c842',
    description: 'Complete fitness solution for serious athletes.',
    features: [
      { t:'All above features',             y:true },
      { t:'Personal trainer guidance',      y:true },
      { t:'Custom workout plan',            y:true },
      { t:'Diet plan integration',          y:true },
      { t:'AI-based recommendations',       y:true },
      { t:'Priority support 24/7',          y:true },
      { t:'Body composition analysis',      y:true },
      { t:'Unlimited class bookings',       y:true },
    ],
  },
];

const GYM_FEATURES = [
  { icon:'🏋️', title:'State-of-art Equipment', desc:'200+ machines from leading brands' },
  { icon:'🧘', title:'Expert Trainers',        desc:'NSCA-certified personal trainers' },
  { icon:'📊', title:'Progress Tracking',      desc:'Weekly body composition analysis' },
  { icon:'🥗', title:'Nutrition Support',      desc:'Integrated diet & workout planning' },
  { icon:'🤖', title:'AI Recommendations',     desc:'Smart workout suggestions daily' },
  { icon:'📱', title:'OnyxAlpha App',          desc:'Track everything from your phone' },
];

export function GymPage() {
  const { user, gymMembership, joinGym } = useApp();
  const navigate = useNavigate();
  const [joining, setJoining] = useState(null);

  async function handleJoin(plan) {
    if (gymMembership === plan.id) { toast('You already have this plan!'); return; }
    setJoining(plan.id);
    await new Promise(r => setTimeout(r, 1200));
    joinGym(plan.id);
    setJoining(null);
    toast.success(`🏋️ Welcome to ${plan.name}! Your gym access is now active.`);
  }

  const C = {
    strength: '#5CE1E6',
    cardio:   '#7B8CFF',
    elite:    '#f5c842',
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom:36, textAlign:'center' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(123,140,255,0.10)', border:'1px solid rgba(123,140,255,0.22)', borderRadius:20, padding:'5px 16px', marginBottom:14 }}>
          <Dumbbell size={13} style={{ color:'#7B8CFF' }}/>
          <span style={{ fontSize:12, fontWeight:700, color:'#a0aaff', letterSpacing:'0.05em' }}>OnyxAlpha GYM</span>
        </div>
        <h1 style={{ fontSize:34, fontWeight:900, letterSpacing:'-0.5px', color:'rgba(255,255,255,0.92)', margin:'0 0 10px' }}>
          Train Like a{' '}
          <span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Champion</span>
        </h1>
        <p style={{ fontSize:15, color:'rgba(255,255,255,0.38)', maxWidth:480, margin:'0 auto' }}>
          World-class gym facilities with AI-powered training plans. Choose your membership and start your transformation.
        </p>
        {gymMembership && (
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginTop:14, background:`${C[gymMembership]}18`, border:`1px solid ${C[gymMembership]}35`, borderRadius:20, padding:'6px 16px' }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:C[gymMembership] }}/>
            <span style={{ fontSize:12, fontWeight:700, color:C[gymMembership] }}>
              Active: {GYM_PLANS.find(p=>p.id===gymMembership)?.name} Plan
            </span>
          </div>
        )}
      </div>

      {/* Pricing cards */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.06fr 1fr', gap:18, maxWidth:960, margin:'0 auto 56px', alignItems:'start' }}>
        {GYM_PLANS.map(plan => {
          const isActive  = gymMembership === plan.id;
          const isLoading = joining === plan.id;
          const Icon = plan.icon;

          return (
            <div key={plan.id}
              style={{
                position:'relative', borderRadius:20, padding:'28px 24px',
                background: plan.popular
                  ? 'linear-gradient(145deg,#13142b,#0f0f1a)'
                  : 'linear-gradient(145deg,#111217,#0D0D12)',
                border: plan.popular
                  ? '1px solid rgba(123,140,255,0.45)'
                  : `1px solid ${plan.color}22`,
                boxShadow: plan.popular
                  ? '0 0 0 1px rgba(123,140,255,0.10), 0 20px 60px rgba(0,0,0,0.70), 0 0 40px rgba(123,140,255,0.18)'
                  : '0 10px 30px rgba(0,0,0,0.55)',
                opacity: isActive ? 1 : 0.92,
                transition:'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow=plan.popular?'0 0 0 1px rgba(123,140,255,0.15), 0 28px 80px rgba(0,0,0,0.80), 0 0 60px rgba(123,140,255,0.28)':`0 20px 60px rgba(0,0,0,0.60), 0 0 30px ${plan.color}22`; }}
              onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=plan.popular?'0 0 0 1px rgba(123,140,255,0.10), 0 20px 60px rgba(0,0,0,0.70), 0 0 40px rgba(123,140,255,0.18)':'0 10px 30px rgba(0,0,0,0.55)'; }}
            >
              {/* Most popular badge */}
              {plan.popular && (
                <div style={{ position:'absolute', top:-13, left:'50%', transform:'translateX(-50%)', background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', color:'#fff', fontSize:11, fontWeight:800, padding:'4px 16px', borderRadius:20, display:'flex', alignItems:'center', gap:5, whiteSpace:'nowrap', boxShadow:'0 0 16px rgba(123,140,255,0.50)' }}>
                  <Star size={10} style={{fill:'#fff'}}/> Most Popular
                </div>
              )}
              {isActive && (
                <div style={{ position:'absolute', top:-13, right:16, background:'linear-gradient(135deg,#34D399,#059669)', color:'#fff', fontSize:10, fontWeight:800, padding:'4px 12px', borderRadius:20, boxShadow:'0 0 12px rgba(52,211,153,0.40)' }}>
                  ✓ Active
                </div>
              )}

              {/* Plan header */}
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
                <div style={{ width:44, height:44, borderRadius:12, background:`${plan.color}18`, border:`1px solid ${plan.color}30`, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 0 16px ${plan.color}22` }}>
                  <Icon size={20} style={{ color:plan.color }}/>
                </div>
                <div>
                  <p style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.10em', color:plan.color, margin:0 }}>{plan.name}</p>
                  <div style={{ display:'flex', alignItems:'baseline', gap:3, marginTop:2 }}>
                    <span style={{ fontSize:28, fontWeight:900, letterSpacing:'-1px', color:'rgba(255,255,255,0.92)' }}>{plan.price}</span>
                    <span style={{ fontSize:12, color:'rgba(255,255,255,0.34)' }}>{plan.period}</span>
                  </div>
                </div>
              </div>

              <p style={{ fontSize:13, color:'rgba(255,255,255,0.38)', marginBottom:18, lineHeight:1.5 }}>{plan.description}</p>

              {/* Features */}
              <ul style={{ listStyle:'none', padding:0, margin:'0 0 22px', display:'flex', flexDirection:'column', gap:8 }}>
                {plan.features.map((f,i) => (
                  <li key={i} style={{ display:'flex', alignItems:'center', gap:9, fontSize:13, color:f.y?'rgba(255,255,255,0.68)':'rgba(255,255,255,0.22)' }}>
                    <div style={{ width:16, height:16, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, background:f.y?`${plan.color}20`:'rgba(255,255,255,0.05)', border:`1px solid ${f.y?plan.color+'35':'rgba(255,255,255,0.07)'}` }}>
                      {f.y
                        ? <Check size={9} style={{ color:plan.color }} strokeWidth={3}/>
                        : <span style={{ fontSize:9, color:'rgba(255,255,255,0.20)' }}>—</span>}
                    </div>
                    {f.t}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handleJoin(plan)}
                disabled={isLoading || isActive}
                style={{
                  width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                  padding:'11px 20px', borderRadius:12, border:'none', fontFamily:'inherit',
                  fontSize:14, fontWeight:700, cursor:isActive?'default':'pointer',
                  transition:'all 0.2s',
                  background: isActive
                    ? 'rgba(52,211,153,0.15)'
                    : plan.popular
                      ? 'linear-gradient(90deg,#7B8CFF,#5CE1E6)'
                      : plan.id === 'elite'
                        ? 'linear-gradient(135deg,#f5c842,#f0963a)'
                        : `linear-gradient(135deg,${plan.color},${plan.color}bb)`,
                  color: isActive ? '#34D399' : plan.id === 'elite' ? '#0B0B0F' : '#fff',
                  boxShadow: isActive ? 'none' : plan.popular ? '0 0 20px rgba(123,140,255,0.35)' : `0 0 16px ${plan.color}35`,
                  opacity: isLoading ? 0.8 : 1,
                }}
                onMouseEnter={e => { if(!isActive && !isLoading) e.currentTarget.style.transform='translateY(-2px) scale(1.02)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform='none'; }}
              >
                {isLoading
                  ? <><Spin/> Processing…</>
                  : isActive
                    ? '✓ Currently Active'
                    : <><Dumbbell size={14}/> Join Now</>}
              </button>
            </div>
          );
        })}
      </div>

      {/* Gym features grid */}
      <div style={{ maxWidth:960, margin:'0 auto 40px' }}>
        <h2 style={{ fontSize:20, fontWeight:800, textAlign:'center', color:'rgba(255,255,255,0.85)', marginBottom:6, letterSpacing:'-0.2px' }}>Why OnyxAlpha Gym?</h2>
        <p style={{ textAlign:'center', color:'rgba(255,255,255,0.28)', fontSize:13, marginBottom:24 }}>Everything you need under one roof.</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
          {GYM_FEATURES.map((f,i) => (
            <div key={i} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:14, padding:'18px 20px', display:'flex', gap:14, alignItems:'flex-start', transition:'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(123,140,255,0.22)'; e.currentTarget.style.transform='translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.06)'; e.currentTarget.style.transform='none'; }}>
              <span style={{ fontSize:26 }}>{f.icon}</span>
              <div>
                <p style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.80)', margin:'0 0 4px' }}>{f.title}</p>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.36)', margin:0, lineHeight:1.5 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ maxWidth:520, margin:'0 auto', textAlign:'center', background:'linear-gradient(145deg,rgba(123,140,255,0.08),rgba(92,225,230,0.04))', border:'1px solid rgba(123,140,255,0.16)', borderRadius:20, padding:'32px 28px' }}>
        <p style={{ fontSize:18, fontWeight:800, color:'rgba(255,255,255,0.88)', marginBottom:6 }}>Not sure which plan?</p>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.36)', marginBottom:18 }}>Start with Strength Only and upgrade anytime. No lock-in period.</p>
        <button className="btn-secondary" onClick={() => handleJoin(GYM_PLANS[0])}>
          <Dumbbell size={13}/> Start with Strength — ₹1,000/mo
        </button>
      </div>
    </div>
  );
}

function Spin() {
  return <svg style={{animation:'spinAnim 1s linear infinite'}} width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity=".2"/><path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity=".75"/></svg>;
}
