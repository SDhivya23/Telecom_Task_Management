import React, { useState, useEffect } from 'react';
import UserMenu from '../menu/UserMenu';
import UserService from '../../services/UserService';
import AdminService from '../../services/AdminService';
import { getUserId } from '../../utils/auth';
import { useNavigate } from 'react-router-dom';
import Popup from '../shared/PopUp';

const RaiseTicket = () => {
  const [form, setForm]     = useState({ type:'FAULT', description:'', location:'', latitude:'', longitude:'' });
  const [admins, setAdmins] = useState([]);
  const [selectedAdmin, setSelectedAdmin] = useState('');
  const [popup, setPopup]   = useState(null);
  const [loading, setLoading] = useState(false);
  const userService  = UserService();
  const adminService = AdminService();
  const userId       = getUserId();
  const navigate     = useNavigate();

  useEffect(() => {
    adminService.getAdmins().then(res => {
      setAdmins(res || []);
      if (res && res.length > 0) setSelectedAdmin(res[0].userId);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      latitude:  form.latitude  ? parseFloat(form.latitude)  : null,
      longitude: form.longitude ? parseFloat(form.longitude) : null,
    };
    const res = await userService.createTicket(userId, selectedAdmin || null, payload);
    setLoading(false);
    if (res) {
      setPopup({ message: `✅ Ticket #${res.ticketId} raised successfully! A confirmation email has been sent to you.`, type:'success' });
      setForm({ type:'FAULT', description:'', location:'', latitude:'', longitude:'' });
      setTimeout(() => navigate('/user/tickets'), 3200);
    } else {
      setPopup({ message:'Failed to raise ticket. Please try again.', type:'error' });
    }
  };

  return (
    <div>
      <UserMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}
      <div className="page">
        <div className="card" style={{ maxWidth:540 }}>
          <h2>🎫 Raise a Ticket</h2>
          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Ticket Type *</label>
              <select value={form.type} onChange={e => setForm({ ...form, type:e.target.value })}>
                <option value="FAULT">🔴 Fault — High Priority</option>
                <option value="INSTALLATION">🟡 Installation — Normal Priority</option>
              </select>
              <small style={{ color:'#888', fontSize:11, marginTop:2, display:'block' }}>
                Fault tickets are prioritised over installation tickets
              </small>
            </div>

            <div className="form-group">
              <label>Assigned Admin *</label>
              {admins.length === 0 ? (
                <div style={{ padding:'8px 12px', background:'#f5f5f5', borderRadius:6, fontSize:13, color:'#888' }}>
                  Loading admins...
                </div>
              ) : (
                <select value={selectedAdmin} onChange={e => setSelectedAdmin(e.target.value)}>
                  {admins.map(a => (
                    <option key={a.userId} value={a.userId}>
                      {a.name} ({a.email})
                    </option>
                  ))}
                </select>
              )}
              <small style={{ color:'#888', fontSize:11, marginTop:2, display:'block' }}>
                The selected admin will review and assign an engineer
              </small>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description:e.target.value })}
                rows={3} placeholder="Describe the issue in detail..." required style={{ resize:'vertical' }} />
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input value={form.location} onChange={e => setForm({ ...form, location:e.target.value })}
                placeholder="e.g. Chennai, Anna Nagar Block 4" required />
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <div className="form-group"><label>Latitude</label>
                <input type="number" step="any" value={form.latitude}
                  onChange={e => setForm({ ...form, latitude:e.target.value })} placeholder="Optional" /></div>
              <div className="form-group"><label>Longitude</label>
                <input type="number" step="any" value={form.longitude}
                  onChange={e => setForm({ ...form, longitude:e.target.value })} placeholder="Optional" /></div>
            </div>

            <div style={{ display:'flex', gap:10 }}>
              <button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit Ticket'}</button>
              <button type="button" onClick={() => navigate('/user/tickets')} style={{ background:'#757575' }}>
                View My Tickets
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RaiseTicket;