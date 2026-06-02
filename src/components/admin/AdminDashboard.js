import React, { useEffect, useState } from 'react';
import AdminMenu from '../menu/AdminMenu';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';
import { getUserId } from '../../utils/auth';

const AdminDashboard = () => {
  const [stats, setStats]             = useState({});
  const [openTickets, setOpenTickets] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [popup, setPopup]             = useState(null);
  const adminService = AdminService();
  const adminId      = getUserId();

  const loadData = async () => {
    const [dash, open, assigns] = await Promise.all([
      adminService.getDashboard(adminId),
      adminService.getMyOpenTickets(adminId),
      adminService.getAllAssignments(adminId)
    ]);
    setStats(dash    || {});
    setOpenTickets(open    || []);
    setAssignments(assigns || []);
  };

  useEffect(() => { loadData(); }, []);

  const statCards = [
    { key:'totalTickets',      label:'Total',       color:'#1976d2', icon:'🎫' },
    { key:'openTickets',       label:'Open',        color:'#1565c0', icon:'📬' },
    { key:'assignedTickets',   label:'Assigned',    color:'#6a1b9a', icon:'📋' },
    { key:'inProgressTickets', label:'In Progress', color:'#e65100', icon:'🔧' },
    { key:'completedTickets',  label:'Completed',   color:'#2e7d32', icon:'✅' },
    { key:'failedTickets',     label:'Failed',      color:'#c62828', icon:'❌' },
    { key:'deferredTickets',   label:'Deferred',    color:'#bf360c', icon:'⏸' },
  ];

  const ticketBadge = (s) => {
    const map = {
      OPEN:'badge-open', ASSIGNED:'badge-assigned', IN_PROGRESS:'badge-inprogress',
      COMPLETED:'badge-completed', FAILED:'badge-failed', DEFERRED:'badge-deferred'
    };
    return <span className={`badge ${map[s]||''}`}>{s?.replace('_',' ')}</span>;
  };

  const hasAlerts = stats.failedTickets > 0 || stats.deferredTickets > 0;
  const recentAssignments = [...assignments].reverse().slice(0, 6);

  return (
    <div>
      <AdminMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}
      <div className="page">
        <h2>Admin Dashboard</h2>

        {/* Alert banner */}
        {hasAlerts && (
          <div style={{ background:'#fff3e0', border:'1.5px solid #ff9800', borderRadius:8,
            padding:'14px 20px', marginBottom:20, display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ fontSize:22 }}>🚨</span>
            <div>
              <b style={{ color:'#e65100' }}>Action Required</b>
              <div style={{ fontSize:13, marginTop:4 }}>
                {stats.failedTickets   > 0 && <span style={{ marginRight:16 }}>❌ <b>{stats.failedTickets}</b> ticket(s) FAILED</span>}
                {stats.deferredTickets > 0 && <span>⏸ <b>{stats.deferredTickets}</b> ticket(s) DEFERRED — needs reassignment</span>}
              </div>
            </div>
            <a href="/admin/assign" style={{ marginLeft:'auto' }}>
              <button className="warning">Go to Assign Page →</button>
            </a>
          </div>
        )}

        {/* Stats */}
        <div className="stat-grid">
          {statCards.map(c => (
            <div className="stat-card" key={c.key}>
              <div style={{ fontSize:22, marginBottom:4 }}>{c.icon}</div>
              <div className="num" style={{ color:c.color }}>{stats[c.key] ?? '—'}</div>
              <div className="label">{c.label}</div>
            </div>
          ))}
        </div>

        {/* Open tickets raised to this admin */}
        <div className="card" style={{ marginBottom:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <h3>📬 Open Tickets Raised to You ({openTickets.length})</h3>
            <a href="/admin/assign"><button style={{ fontSize:12, padding:'5px 14px' }}>Assign Tickets →</button></a>
          </div>
          {openTickets.length === 0 ? (
            <p style={{ color:'#888', fontSize:13 }}>No open tickets. All caught up! ✅</p>
          ) : (
            <table>
              <thead>
                <tr><th>ID</th><th>Type</th><th>Description</th><th>Location</th><th>Priority</th><th>Raised By</th><th>Date</th></tr>
              </thead>
              <tbody>
                {openTickets.map(t => (
                  <tr key={t.ticketId}>
                    <td><b>#{t.ticketId}</b></td>
                    <td>{t.type}</td>
                    <td style={{ maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.description}</td>
                    <td>📍 {t.location}</td>
                    <td>{t.priority === 2 ? '🔴 High' : '🟡 Normal'}</td>
                    <td>{t.user?.name || '—'}</td>
                    <td style={{ fontSize:11 }}>{t.createdAt ? new Date(t.createdAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Recent assignments */}
        <div className="card" style={{ marginBottom:20 }}>
          <h3 style={{ marginBottom:14 }}>📋 Recent Assignments</h3>
          {recentAssignments.length === 0 ? (
            <p style={{ color:'#888', fontSize:13 }}>No assignments yet.</p>
          ) : (
            <table>
              <thead>
                <tr><th>Assignment</th><th>Ticket</th><th>Engineer</th><th>Ticket Status</th><th>Assignment Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {recentAssignments.map(a => (
                  <tr key={a.assignmentId}>
                    <td>#{a.assignmentId}</td>
                    <td>#{a.ticket?.ticketId} — {a.ticket?.type}</td>
                    <td><b>{a.engineer?.user?.name || a.engineer?.name || `#${a.engineer?.engineerId}`}</b></td>
                    <td>{ticketBadge(a.ticket?.status)}</td>
                    <td><span className={`badge badge-${(a.status||'').toLowerCase()}`}>{a.status}</span></td>
                    <td style={{ fontSize:11 }}>{a.assignedDate ? new Date(a.assignedDate).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Quick actions */}
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginTop:10 }}>
            <a href="/admin/assign"><button>📋 Assign Tickets</button></a>
            <a href="/admin/create-user"><button style={{ background:'#2e7d32' }}>➕ Create User</button></a>
            <a href="/admin/engineers"><button style={{ background:'#6a1b9a' }}>🔧 View Engineers</button></a>
            <a href="/admin/hazards"><button className="warning">⚠️ Manage Hazards</button></a>
            <a href="/admin/holidays"><button style={{ background:'#388e3c' }}>📅 View Leaves</button></a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;