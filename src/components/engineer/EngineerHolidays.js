import React, { useEffect, useState } from 'react';
import EngineerMenu from '../menu/EngineerMenu';
import { getAuthHeaders, getUserId } from '../../utils/auth';
import Popup from '../shared/PopUp';
import axios from 'axios';

const BASE = 'http://localhost:8080/api/holidays';

const EngineerHolidays = () => {
  const [holidays, setHolidays] = useState([]);
  const [form, setForm] = useState({ holidayDate: '', description: '' });
  const [popup, setPopup] = useState(null);
  const engineerId = getUserId();

  const loadHolidays = async () => {
    try {
      const res = await axios.get(`${BASE}/all`, { headers: getAuthHeaders() });
      const mine = (res.data || []).filter(h => h.engineer?.engineerId === parseInt(engineerId));
      setHolidays(mine);
    } catch (e) { setHolidays([]); }
  };

  useEffect(() => { loadHolidays(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${BASE}?engineerId=${engineerId}&holidayDate=${form.holidayDate}&description=${encodeURIComponent(form.description || '')}`,
        {},
        { headers: getAuthHeaders() }
      );
      setPopup({ message: `✅ Leave applied for ${form.holidayDate} successfully!`, type: 'success' });
      setForm({ holidayDate: '', description: '' });
      loadHolidays();
    } catch (e) {
      setPopup({ message: e.response?.data?.message || 'Failed. Leave may already exist for this date.', type: 'error' });
    }
  };

  const handleDelete = async (id, date) => {
    if (!window.confirm(`Cancel leave on ${date}?`)) return;
    try {
      await axios.delete(`${BASE}/${id}`, { headers: getAuthHeaders() });
      setPopup({ message: `Leave on ${date} cancelled successfully.`, type: 'info' });
      loadHolidays();
    } catch (e) {
      setPopup({ message: 'Failed to cancel leave.', type: 'error' });
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <EngineerMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}
      <div className="page">
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 20 }}>
          <div className="card">
            <h2>Apply for Leave</h2>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label>Leave Date *</label>
                <input type="date" value={form.holidayDate}
                  onChange={e => setForm({ ...form, holidayDate: e.target.value })}
                  required min={today} />
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea rows={3} value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Optional reason..." style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" style={{ width: '100%' }}>Apply Leave</button>
            </form>
          </div>

          <div>
            <h2>My Leave History</h2>
            {holidays.length === 0 ? (
              <div className="card"><p style={{ color: '#888' }}>No leaves applied yet.</p></div>
            ) : (
              <table>
                <thead>
                  <tr><th>ID</th><th>Leave Date</th><th>Applied On</th><th>Reason</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {holidays.map(h => {
                    const isPast = h.holidayDate < today;
                    const isToday = h.holidayDate === today;
                    return (
                      <tr key={h.holidayId} style={{ background: isToday ? '#e8f5e9' : 'inherit' }}>
                        <td>#{h.holidayId}</td>
                        <td><b>{h.holidayDate}</b>{isToday && <span className="badge badge-completed" style={{ marginLeft: 6 }}>TODAY</span>}</td>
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
                          {!isPast && (
                            <button className="danger" style={{ fontSize: 12, padding: '4px 10px' }}
                              onClick={() => handleDelete(h.holidayId, h.holidayDate)}>
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineerHolidays;