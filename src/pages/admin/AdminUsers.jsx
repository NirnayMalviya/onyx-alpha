import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, UserX, ShieldCheck, Shield, User } from 'lucide-react';
import toast from 'react-hot-toast';

const ROLES = ['user','admin','superadmin'];
const PLANS = ['free','pro','elite','gym_elite'];

export function AdminUsers() {
  const { users, updateUserRole, removeUser, user:currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filtered = users
    .filter(u => roleFilter==='All' || u.role===roleFilter)
    .filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  function handleRoleChange(userId, newRole) {
    if (userId === currentUser?.id) { toast.error("You can't change your own role!"); return; }
    updateUserRole(userId, newRole);
    toast.success(`Role updated to ${newRole}`);
  }

  function handleRemove(userId, name) {
    if (userId === currentUser?.id) { toast.error("You can't remove yourself!"); return; }
    if (confirm(`Remove ${name}?`)) { removeUser(userId); toast.success(`${name} removed`); }
  }

  const roleIcon = (role) => {
    if (role==='superadmin') return { icon:'👑', bg:'rgba(245,200,66,0.15)', color:'#fde68a', border:'rgba(245,200,66,0.25)' };
    if (role==='admin')      return { icon:'🛡️', bg:'rgba(123,140,255,0.15)', color:'#a0aaff', border:'rgba(123,140,255,0.25)' };
    return                          { icon:'👤', bg:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.50)', border:'rgba(255,255,255,0.08)' };
  };

  return (
    <div>
      <div style={{ marginBottom:28 }}>
        <h1 className="page-title">Manage Users</h1>
        <p className="page-sub">View, edit roles, and manage all registered users.</p>
      </div>

      {/* Summary chips */}
      <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap' }}>
        {[['All',users.length,'rgba(255,255,255,0.06)','rgba(255,255,255,0.50)'],
          ['user',users.filter(u=>u.role==='user').length,'rgba(123,140,255,0.12)','#a0aaff'],
          ['admin',users.filter(u=>u.role==='admin').length,'rgba(92,225,230,0.12)','#5CE1E6'],
          ['superadmin',users.filter(u=>u.role==='superadmin').length,'rgba(245,200,66,0.12)','#fde68a'],
        ].map(([role,count,bg,color])=>(
          <button key={role} onClick={()=>setRoleFilter(role)}
            style={{ padding:'6px 14px', borderRadius:20, fontSize:12, fontWeight:700, cursor:'pointer', border:'none', fontFamily:'inherit', transition:'all 0.18s', background:roleFilter===role?bg:'rgba(255,255,255,0.03)', color:roleFilter===role?color:'rgba(255,255,255,0.38)', outline:roleFilter===role?`1px solid ${color}40`:'none' }}>
            {role} ({count})
          </button>
        ))}
      </div>

      <div className="card">
        {/* Search */}
        <div style={{ marginBottom:16, position:'relative' }}>
          <Search size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.25)' }}/>
          <input className="form-control" placeholder="Search by name or email…" value={search} onChange={e=>setSearch(e.target.value)} style={{ paddingLeft:34 }}/>
        </div>

        <div style={{ overflowX:'auto' }}>
          <table className="data-table">
            <thead>
              <tr><th>User</th><th>Role</th><th>Plan</th><th>Joined</th><th>Workouts</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => {
                const rb = roleIcon(u.role);
                const isSelf = u.id === currentUser?.id;
                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#7B8CFF,#5CE1E6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:800, color:'#fff', flexShrink:0, position:'relative' }}>
                          {u.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                          {isSelf && <div style={{ position:'absolute', bottom:-2, right:-2, width:10, height:10, borderRadius:'50%', background:'#34D399', border:'2px solid #0B0B0F' }}/>}
                        </div>
                        <div>
                          <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.78)', margin:0 }}>{u.name}{isSelf && <span style={{ fontSize:9, color:'#34D399', marginLeft:6, fontWeight:800 }}>YOU</span>}</p>
                          <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:0 }}>{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize:11, fontWeight:700, padding:'3px 9px', borderRadius:20, background:rb.bg, color:rb.color, border:`1px solid ${rb.border}` }}>
                        {rb.icon} {u.role}
                      </span>
                    </td>
                    <td><span className="badge-slate">{u.plan}</span></td>
                    <td style={{ fontSize:12, color:'rgba(255,255,255,0.35)' }}>{u.joined}</td>
                    <td style={{ fontWeight:700, color:'rgba(255,255,255,0.68)' }}>{u.workouts}</td>
                    <td>
                      <span style={{ fontSize:11, fontWeight:700, padding:'2px 8px', borderRadius:20, background:u.status==='active'?'rgba(52,211,153,0.12)':'rgba(239,68,68,0.10)', color:u.status==='active'?'#34D399':'#f87171', border:`1px solid ${u.status==='active'?'rgba(52,211,153,0.20)':'rgba(239,68,68,0.18)'}` }}>{u.status}</span>
                    </td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        {/* Role change dropdown */}
                        <select value={u.role} onChange={e=>handleRoleChange(u.id,e.target.value)} disabled={isSelf}
                          style={{ fontSize:11, padding:'4px 8px', borderRadius:7, border:'1px solid rgba(255,255,255,0.10)', background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.70)', fontFamily:'inherit', cursor:isSelf?'not-allowed':'pointer', opacity:isSelf?0.4:1 }}>
                          {ROLES.map(r=><option key={r} value={r}>{r}</option>)}
                        </select>
                        {/* Remove */}
                        <button onClick={()=>handleRemove(u.id,u.name)} disabled={isSelf}
                          style={{ padding:'4px 8px', borderRadius:7, border:'1px solid rgba(239,68,68,0.20)', background:'rgba(239,68,68,0.08)', color:'#f87171', fontSize:11, cursor:isSelf?'not-allowed':'pointer', fontFamily:'inherit', opacity:isSelf?0.3:1, display:'flex', alignItems:'center', gap:4 }}>
                          <UserX size={11}/> Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize:11, color:'rgba(255,255,255,0.22)', textAlign:'right', marginTop:12 }}>{filtered.length} of {users.length} users</p>
      </div>
    </div>
  );
}
