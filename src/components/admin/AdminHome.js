import React from 'react';
import AdminMenu from '../menu/AdminMenu';
import { getUserName } from '../../utils/auth';

const AdminHome = () => (
  <div>
    <AdminMenu />
    <div className="page">
      <div className="card">
        <h2>Welcome, {getUserName()} 👋</h2>
        <p style={{ color:'#555', marginTop:8 }}>You are logged in as Admin.</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(175px,1fr))', gap:16, marginTop:20 }}>
          {[
            { href:'/admin/dashboard',   label:'📊 Dashboard',      color:'#1976d2' },
            { href:'/admin/engineers',   label:'🔧 Engineers',       color:'#6a1b9a' },
            { href:'/admin/assign',      label:'📋 Assign Tickets',  color:'#e65100' },
            { href:'/admin/hazards',     label:'⚠️ Hazards',         color:'#d32f2f' },
            { href:'/admin/holidays',    label:'📅 Leaves',          color:'#388e3c' },
            { href:'/admin/create-user', label:'➕ Create User',      color:'#00695c' },
          ].map(item => (
            <a key={item.href} href={item.href} style={{ textDecoration:'none' }}>
              <div style={{ background:item.color, color:'#fff', borderRadius:10,
                padding:'24px 16px', textAlign:'center', fontWeight:600, fontSize:14, cursor:'pointer' }}>
                {item.label}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AdminHome;