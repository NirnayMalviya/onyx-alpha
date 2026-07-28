import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TESTIMONIALS, TRUST_STATS } from '../utils/data';
import { Check, X, Zap, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const PLANS = [
  { id:'free',  name:'Starter', nameColor:'rgba(255,255,255,0.50)', price:'Free',  period:'',       original:'',     description:'Perfect for exploring FitAI.', popular:false, ctaLabel:'Current Plan', ctaDisabled:true,
    features:[{t:'5 predictions / day',y:true},{t:'Basic 7-day history',y:true},{t:'AI tips (limited)',y:true},{t:'Weekly summary',y:true},{t:'Personalized diet plans',y:false},{t:'PDF meal plan',y:false},{t:'Unlimited predictions',y:false},{t:'Priority support',y:false}] },
  { id:'pro',   name:'Pro',     nameColor:'#7B8CFF',                price:'₹199', period:'/month',  original:'₹399', description:'Everything you need to hit your goals.', popular:true,  ctaLabel:'Upgrade to Pro', ctaType:'primary',
    features:[{t:'Unlimited predictions',y:true},{t:'Full history & analytics',y:true},{t:'Personalized diet plans',y:true},{t:'PDF meal plan download',y:true},{t:'Priority AI support',y:true},{t:'Weekly AI insights',y:true},{t:'Food calorie calculator',y:true},{t:'Wearable sync',y:false}] },
  { id:'elite', name:'Elite',   nameColor:'#f5c842',                price:'₹499', period:'/month',  original:'₹999', description:'For serious athletes and coaches.', popular:false, ctaLabel:'Go Elite',       ctaType:'upgrade',
    features:[{t:'Everything in Pro',y:true},{t:'1-on-1 AI coaching',y:true},{t:'Wearable sync (Fitbit, Apple)',y:true},{t:'Custom workout plans',y:true},{t:'Blood report analysis',y:true},{t:'Family plan (5 users)',y:true},{t:'White-glove onboarding',y:true},{t:'API access',y:true}] },
];

export function PricingPage() {
  const { isPremium, upgradeToPremium } = useApp();
  const navigate = useNavigate();

  function upgrade(plan) {
    if (plan.ctaDisabled) return;
    upgradeToPremium();
    toast.success(`🎉 Welcome to ${plan.name}! All features unlocked.`);
    navigate('/dashboard');
  }

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign:'center', marginBottom:52 }}>
        <div style={{ display:'inline-block', background:'rgba(123,140,255,0.12)', border:'1px solid rgba(123,140,255,0.24)', color:'#a0aaff', fontSize:12, fontWeight:700, padding:'6px 18px', borderRadius:20, marginBottom:16, letterSpacing:'0.05em' }}>
          🎉 Limited Time — 50% Off All Plans
        </div>
        <h1 style={{ fontSize:36, fontWeight:900, letterSpacing:'-0.5px', color:'rgba(255,255,255,0.92)', margin:'0 0 12px' }}>
          Simple, Transparent <span style={{ background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Pricing</span>
        </h1>
        <p style={{ fontSize:15, color:'rgba(255,255,255,0.36)', maxWidth:400, margin:'0 auto' }}>
          Start free, upgrade when you're ready. No hidden fees. Cancel anytime.
        </p>
      </div>

      {/* Plan cards */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.06fr 1fr', gap:16, maxWidth:900, margin:'0 auto 64px', alignItems:'start' }}>
        {PLANS.map(plan => (
          <div key={plan.id}
            style={{
              position:'relative', borderRadius:18, padding:'28px 26px',
              background: plan.popular ? 'linear-gradient(145deg,#15162A,#0f0f1a)' : 'linear-gradient(145deg,#111217,#0D0D12)',
              border: plan.popular ? '1px solid rgba(123,140,255,0.45)' : '1px solid rgba(255,255,255,0.06)',
              boxShadow: plan.popular
                ? '0 0 0 1px rgba(123,140,255,0.10), 0 20px 60px rgba(0,0,0,0.70), 0 0 40px rgba(123,140,255,0.18)'
                : '0 10px 30px rgba(0,0,0,0.55)',
              opacity: !plan.popular ? 0.88 : 1,
              transition:'transform 0.25s, box-shadow 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; if(plan.popular) e.currentTarget.style.boxShadow='0 0 0 1px rgba(123,140,255,0.14), 0 28px 80px rgba(0,0,0,0.80), 0 0 60px rgba(123,140,255,0.28)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow=plan.popular?'0 0 0 1px rgba(123,140,255,0.10), 0 20px 60px rgba(0,0,0,0.70), 0 0 40px rgba(123,140,255,0.18)':'0 10px 30px rgba(0,0,0,0.55)'; }}
          >
            {plan.popular && (
              <div style={{ position:'absolute', top:-13, left:'50%', transform:'translateX(-50%)', background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', color:'#fff', fontSize:11, fontWeight:800, padding:'4px 16px', borderRadius:20, display:'flex', alignItems:'center', gap:5, whiteSpace:'nowrap', boxShadow:'0 0 16px rgba(123,140,255,0.50)' }}>
                <Star size={10} style={{fill:'#fff'}}/> Most Popular
              </div>
            )}

            <p style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.10em', color:plan.nameColor, marginBottom:10 }}>{plan.name}</p>
            <div style={{ marginBottom:4 }}>
              <span style={{ fontSize:38, fontWeight:900, letterSpacing:'-1px', color:'rgba(255,255,255,0.92)' }}>{plan.price}</span>
              {plan.period && <span style={{ fontSize:13, color:'rgba(255,255,255,0.34)', fontWeight:500 }}>{plan.period}</span>}
            </div>
            {plan.original && <p style={{ fontSize:12, color:'rgba(255,255,255,0.26)', marginBottom:4 }}><s>{plan.original}</s> <span style={{ color:'#34D399', fontWeight:700 }}>50% off</span></p>}
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.36)', marginBottom:22 }}>{plan.description}</p>

            <ul style={{ listStyle:'none', padding:0, margin:'0 0 24px', display:'flex', flexDirection:'column', gap:9 }}>
              {plan.features.map((f,i) => (
                <li key={i} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, color:f.y?'rgba(255,255,255,0.68)':'rgba(255,255,255,0.22)' }}>
                  <div style={{ width:16, height:16, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, background:f.y?'rgba(123,140,255,0.15)':'rgba(255,255,255,0.05)', border:`1px solid ${f.y?'rgba(123,140,255,0.26)':'rgba(255,255,255,0.07)'}` }}>
                    {f.y ? <Check size={9} style={{color:'#7B8CFF'}} strokeWidth={3}/> : <X size={9} style={{color:'rgba(255,255,255,0.20)'}} strokeWidth={2}/>}
                  </div>
                  {f.t}
                </li>
              ))}
            </ul>

            {plan.ctaDisabled ? (
              <button className="btn-ghost btn-full" disabled>{plan.ctaLabel}</button>
            ) : plan.ctaType === 'upgrade' ? (
              <button className="btn-upgrade btn-full" onClick={() => upgrade(plan)} disabled={isPremium}>
                {isPremium ? '✓ Active' : plan.ctaLabel}
              </button>
            ) : (
              <button className="btn-primary btn-full btn-glow" onClick={() => upgrade(plan)} disabled={isPremium}>
                {isPremium ? '✓ Active' : plan.ctaLabel}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Trust strip */}
      <div style={{ maxWidth:860, margin:'0 auto 56px', background:'linear-gradient(145deg,rgba(123,140,255,0.05),rgba(92,225,230,0.03))', border:'1px solid rgba(123,140,255,0.12)', borderRadius:16, padding:'22px 32px', display:'flex', alignItems:'center', justifyContent:'space-around' }}>
        {TRUST_STATS.map((s,i) => (
          <div key={i} style={{ textAlign:'center', ...(i>0?{borderLeft:'1px solid rgba(255,255,255,0.05)',paddingLeft:40,marginLeft:8}:{}) }}>
            <p style={{ fontSize:24, fontWeight:900, background:'linear-gradient(90deg,#7B8CFF,#5CE1E6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', margin:0 }}>{s.value}</p>
            <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'4px 0 0' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <div style={{ maxWidth:900, margin:'0 auto 56px' }}>
        <h2 style={{ fontSize:22, fontWeight:800, textAlign:'center', color:'rgba(255,255,255,0.82)', marginBottom:6, letterSpacing:'-0.2px' }}>Loved by 28,000+ Users</h2>
        <p style={{ textAlign:'center', color:'rgba(255,255,255,0.28)', fontSize:13, marginBottom:24 }}>Real people, real results across India.</p>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>
          {TESTIMONIALS.map((t,i) => (
            <div key={i} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:14, padding:18, boxShadow:'0 8px 24px rgba(0,0,0,0.45)' }}>
              <div style={{ display:'flex', gap:2, marginBottom:10 }}>
                {[...Array(5)].map((_,s) => <Star key={s} size={12} style={{ fill:s<t.stars?'#f5c842':'rgba(255,255,255,0.10)', color:s<t.stars?'#f5c842':'rgba(255,255,255,0.10)' }}/>)}
              </div>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.48)', lineHeight:1.65, fontStyle:'italic', marginBottom:14 }}>"{t.text}"</p>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ width:30, height:30, borderRadius:'50%', background:t.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:800, color:'#fff', flexShrink:0 }}>{t.avatar}</div>
                <div>
                  <p style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.72)', margin:0 }}>{t.name}</p>
                  <p style={{ fontSize:10, color:'rgba(255,255,255,0.26)', margin:0 }}>{t.plan} · {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={{ maxWidth:680, margin:'0 auto 56px' }}>
        <h2 style={{ fontSize:20, fontWeight:800, textAlign:'center', color:'rgba(255,255,255,0.82)', marginBottom:20 }}>Frequently Asked Questions</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {[
            ['Can I cancel anytime?','Yes! Cancel anytime from your settings page with one click. No questions asked, no cancellation fees.'],
            ['Is my data secure?','All data is encrypted with AES-256 and stored on Indian servers. We never sell your data to third parties.'],
            ['Does the free plan expire?','No! The free plan is forever. You get 5 predictions/day and basic features without ever paying.'],
            ['Which payment methods are accepted?','We accept all major methods: UPI, credit/debit cards, net banking, and wallets via Razorpay.'],
            ['How accurate is the AI prediction?','Our model achieves within ±8% accuracy compared to lab-grade calorimeters, validated on 50,000+ sessions.'],
          ].map(([q,a],i) => (
            <div key={i} style={{ background:'linear-gradient(145deg,#111217,#0D0D12)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:12, padding:'14px 18px' }}>
              <p style={{ fontWeight:700, fontSize:14, color:'rgba(255,255,255,0.78)', margin:'0 0 6px' }}>{q}</p>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.38)', lineHeight:1.6, margin:0 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ maxWidth:520, margin:'0 auto', textAlign:'center', background:'linear-gradient(145deg,rgba(123,140,255,0.08),rgba(92,225,230,0.04))', border:'1px solid rgba(123,140,255,0.16)', borderRadius:20, padding:'40px 32px' }}>
        <h2 style={{ fontSize:22, fontWeight:800, color:'rgba(255,255,255,0.88)', marginBottom:8, letterSpacing:'-0.2px' }}>Ready to transform your fitness?</h2>
        <p style={{ fontSize:13, color:'rgba(255,255,255,0.36)', marginBottom:22 }}>Join 28,000+ users who upgraded to FitAI Pro.</p>
        <button className="btn-primary btn-glow" onClick={() => navigate('/predict')} style={{ fontSize:15, padding:'12px 28px' }}>
          <Zap size={15} style={{fill:'#fff'}}/> Start Free Today
        </button>
        <p style={{ fontSize:11, color:'rgba(255,255,255,0.22)', marginTop:12 }}>No credit card required for free plan.</p>
      </div>
    </div>
  );
}
