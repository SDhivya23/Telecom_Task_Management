import React, { useEffect, useState } from 'react';
import AdminMenu from '../menu/AdminMenu';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';

const AdminHolidays = () => {
  const [holidays, setHolidays] = useState([]);
  const [todayLeave, setTodayLeave] = useState([]);
  const [popup, setPopup] = useState(null);
  const adminService = AdminService();

  const loadData = async () => {
    const [all, onLeave] = await Promise.all([
      adminService.getAllHolidays(),
      adminService.getEngineersOnLeave()
    ]);
    setHolidays(all || []);
    setTodayLeave(onLeave || []);
  };

  useEffect(() => { loadData(); }, []);

  const handleDelete = async (id, date) => {
    if (!window.confirm('Remove this leave entry?')) return;
    await adminService.deleteHoliday(id);
    setPopup({ message: `Leave entry for ${date} removed.`, type: 'info' });
    loadData();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <AdminMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}
      <div className="page">

        {todayLeave.length > 0 && (
          <div style={{ background: '#fff3e0', border: '1px solid #ff9800', borderRadius: 8, padding: '12px 18px', marginBottom: 20 }}>
            📅 <b>{todayLeave.length} engineer(s) on leave today:</b>{' '}
            {todayLeave.map(e => e.name || `#${e.engineerId}`).join(', ')}
          </div>
        )}

        <h2>All Engineer Leaves</h2>
        <p style={{ color: '#777', fontSize: 13, marginBottom: 14 }}>
          Engineers apply their own leaves. You can remove incorrect entries if needed.
        </p>

        {holidays.length === 0 ? (
          <div className="card"><p>No leave records found.</p></div>
        ) : (
          <table>
            <thead>
              <tr><th>ID</th><th>Engineer</th><th>Leave Date</th><th>Applied On</th><th>Reason</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {holidays.map(h => {
                const isToday = h.holidayDate === today;
                const isPast = h.holidayDate < today;
                return (
                  <tr key={h.holidayId} style={{ background: isToday ? '#fff3e0' : 'inherit' }}>
                    <td>#{h.holidayId}</td>
                    <td><b>{h.engineer?.user?.name || `Engineer #${h.engineer?.engineerId}`}</b></td>
                    <td>
                      {h.holidayDate}
                      {isToday && <span className="badge badge-failed" style={{ marginLeft: 6 }}>TODAY</span>}
                    </td>
                    <td>{h.date || '—'}</td>
                    <td>{h.description || '—'}</td>
                    <td>
                      {isPast
                        ? <span className="badge badge-completed">Past</span>
                        : isToday
                        ? <span className="badge badge-inprogress">On Leave</span>
                        : <span className="badge badge-open">Upcoming</span>
                      }
                    </td>
                    <td>
                      <button className="danger" style={{ fontSize: 12, padding: '4px 10px' }}
                        onClick={() => handleDelete(h.holidayId, h.holidayDate)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminHolidays;