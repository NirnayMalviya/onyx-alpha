export function ProgressBar({ value, max, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress-track">
      <div className="progress-bar" style={{ width:`${pct}%`, ...(color ? { background:color, boxShadow:'none' } : {}) }} />
    </div>
  );
}

export function ProgressRow({ label, value, max, unit='', color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, fontSize:12 }}>
        <span style={{ color:'rgba(255,255,255,0.38)' }}>{label}</span>
        <span style={{ fontWeight:700, color:'rgba(255,255,255,0.72)' }}>
          {value}{unit} <span style={{ color:'rgba(255,255,255,0.22)', fontWeight:400 }}>/ {max}{unit}</span>
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-bar" style={{ width:`${pct}%`, ...(color ? { background:color } : {}) }} />
      </div>
    </div>
  );
}
