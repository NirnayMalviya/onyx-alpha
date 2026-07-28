import { Sidebar } from './Sidebar';
import { Topbar }  from './Topbar';
import { Outlet }  from 'react-router-dom';

export function AppLayout() {
  return (
    <div style={{ minHeight:'100vh', background:'#0B0B0F' }}>
      <Sidebar />
      <Topbar />
      <main style={{ marginLeft:220, paddingTop:56, minHeight:'100vh' }}>
        <div style={{ padding:'28px 32px' }} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
