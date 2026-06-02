import React, { useEffect, useState } from 'react';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';

/* ─────────────────────────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────────────────────────── */
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .hz-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes hz-fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes hz-rowIn {
    from { opacity: 0; transform: translateX(-6px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  /* ── Page shell ── */
  .hz-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 28px 28px 52px;
    animation: hz-fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  /* ── Page header ── */
  .hz-page-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }
  .hz-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #dc2626, #f97316);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(220,38,38,0.25);
    flex-shrink: 0;
  }
  .hz-page-title {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
    margin: 0;
  }

  /* ── Layout ── */
  .hz-layout {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 22px;
    align-items: start;
  }
  @media (max-width: 900px) {
    .hz-layout { grid-template-columns: 1fr; }
  }

  /* ── Form card ── */
  .hz-form-card {
    background: #fff;
    border-radius: 18px;
    border: 1px solid rgba(220,38,38,0.08);
    box-shadow: 0 4px 24px rgba(220,38,38,0.07);
    overflow: hidden;
    position: sticky;
    top: 24px;
  }
  .hz-form-card-accent {
    height: 4px;
    background: linear-gradient(90deg, #dc2626, #f97316);
  }
  .hz-form-card-body { padding: 22px 22px 20px; }

  .hz-form-card-title {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.2px;
    margin: 0 0 18px;
    display: flex;
    align-items: center;
    gap: 7px;
  }

  /* ── Form fields ── */
  .hz-field { margin-bottom: 14px; }
  .hz-label {
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9ca3af;
    margin-bottom: 6px;
  }
  .hz-input,
  .hz-textarea,
  .hz-select {
    width: 100%;
    padding: 10px 14px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
    color: #111827;
    font-size: 13.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    outline: none;
    transition: border-color 0.18s, box-shadow 0.18s;
    box-sizing: border-box;
  }
  .hz-input:focus,
  .hz-textarea:focus,
  .hz-select:focus {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgba(220,38,38,0.09);
    background: #fff;
  }
  .hz-input::placeholder,
  .hz-textarea::placeholder { color: #c4c9d4; }
  .hz-textarea { resize: vertical; min-height: 80px; }
  .hz-select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239ca3af' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 34px;
    cursor: pointer;
  }

  /* ── Coord row ── */
  .hz-coord-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  /* ── Form buttons ── */
  .hz-btn-row { display: flex; gap: 10px; margin-top: 18px; }
  .hz-btn-submit {
    flex: 1;
    padding: 10px 18px;
    background: linear-gradient(135deg, #dc2626, #f97316);
    border: none; border-radius: 10px;
    color: #fff; font-size: 13px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(220,38,38,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  }
  .hz-btn-submit:hover { transform: translateY(-1px); box-shadow: 0 7px 20px rgba(220,38,38,0.36); }

  .hz-btn-cancel {
    padding: 10px 18px;
    background: transparent;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
    color: #6b7280; font-size: 13px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: background 0.18s, transform 0.18s;
  }
  .hz-btn-cancel:hover { background: #f0f4ff; transform: translateY(-1px); }

  /* ── Table panel ── */
  .hz-table-panel {
    background: #fff;
    border-radius: 18px;
    border: 1px solid rgba(59,91,219,0.07);
    box-shadow: 0 4px 24px rgba(59,91,219,0.06);
    overflow: hidden;
  }
  .hz-table-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 22px 16px;
    border-bottom: 1px solid #f0f4ff;
    gap: 12px;
  }
  .hz-table-title {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.2px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .hz-count-badge {
    font-size: 11px; font-weight: 800;
    padding: 2px 9px; border-radius: 12px;
    background: #fef2f2; color: #dc2626;
    border: 1px solid #fecaca;
  }

  /* ── Table ── */
  .hz-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  .hz-table thead tr {
    background: #f8faff;
    border-bottom: 1.5px solid #e5e9f8;
  }
  .hz-table th {
    padding: 11px 16px;
    text-align: left;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #9ca3af;
    white-space: nowrap;
  }
  .hz-table tbody tr {
    border-bottom: 1px solid #f3f4f6;
    transition: background 0.15s;
    animation: hz-rowIn 0.3s cubic-bezier(0.16,1,0.3,1) both;
  }
  .hz-table tbody tr:last-child { border-bottom: none; }
  .hz-table tbody tr:hover { background: #fafbff; }
  .hz-table td {
    padding: 13px 16px;
    color: #374151;
    vertical-align: middle;
  }

  /* ── Table cells ── */
  .hz-td-id {
    font-size: 12px;
    font-weight: 700;
    color: #9ca3af;
    font-variant-numeric: tabular-nums;
  }
  .hz-td-location {
    font-weight: 700;
    color: #111827;
    font-size: 13px;
  }
  .hz-td-desc {
    color: #6b7280;
    font-size: 12.5px;
    max-width: 220px;
    line-height: 1.45;
  }

  /* ── Risk badge ── */
  .hz-risk {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 11px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .hz-risk-low    { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
  .hz-risk-medium { background: #fffbeb; color: #b45309; border: 1px solid #fde68a; }
  .hz-risk-high   { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }

  /* ── Action buttons ── */
  .hz-btn-edit {
    padding: 6px 14px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 7px;
    color: #2563eb; font-size: 11.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    margin-right: 6px;
    transition: background 0.15s, transform 0.15s;
  }
  .hz-btn-edit:hover { background: #dbeafe; transform: translateY(-1px); }

  .hz-btn-delete {
    padding: 6px 14px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 7px;
    color: #dc2626; font-size: 11.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: background 0.15s, transform 0.15s;
  }
  .hz-btn-delete:hover { background: #fee2e2; transform: translateY(-1px); }

  /* ── Empty state ── */
  .hz-empty {
    padding: 52px 28px;
    text-align: center;
  }
  .hz-empty-icon { font-size: 36px; margin-bottom: 10px; }
  .hz-empty-text { font-size: 13.5px; color: #9ca3af; font-weight: 500; margin: 0; }
`;

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */
const riskMeta = {
  LOW:    { cls: 'hz-risk-low',    icon: '🟢', label: 'Low'    },
  MEDIUM: { cls: 'hz-risk-medium', icon: '🟡', label: 'Medium' },
  HIGH:   { cls: 'hz-risk-high',   icon: '🔴', label: 'High'   },
};

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */
const HazardManagement = ({ MenuComponent }) => {
  const [hazards, setHazards] = useState([]);
  const [form, setForm] = useState({
    location: '', latitude: '', longitude: '', description: '', riskLevel: 'LOW'
  });
  const [editId, setEditId]   = useState(null);
  const [popup,  setPopup]    = useState(null);

  const service = AdminService();

  const loadHazards = async () => {
    const res = await service.getHazards();
    setHazards(res || []);
  };

  useEffect(() => { loadHazards(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      latitude:  parseFloat(form.latitude  || 0),
      longitude: parseFloat(form.longitude || 0),
    };
    const res = editId
      ? await service.updateHazard(editId, payload)
      : await service.createHazard(payload);
    if (res) setPopup({ message: '✅ Hazard saved successfully!', type: 'success' });
    setForm({ location: '', latitude: '', longitude: '', description: '', riskLevel: 'LOW' });
    setEditId(null);
    loadHazards();
  };

  const handleEdit = (h) => {
    setEditId(h.hazardId);
    setForm({
      location:    h.location    || '',
      latitude:    h.latitude    || '',
      longitude:   h.longitude   || '',
      description: h.description || '',
      riskLevel:   h.riskLevel   || 'LOW',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    await service.deleteHazard(id);
    setPopup({ message: '🗑️ Hazard deleted', type: 'info' });
    loadHazards();
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div>
      <style>{globalStyle}</style>
      <MenuComponent />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}

      <div className="hz-page">

        {/* Page title */}
        <div className="hz-page-header">
          <div className="hz-page-title-icon">⚠️</div>
          <h1 className="hz-page-title">Hazard Management</h1>
        </div>

        <div className="hz-layout">

          {/* ── FORM ── */}
          <div className="hz-form-card">
            <div className="hz-form-card-accent" />
            <div className="hz-form-card-body">

              <h2 className="hz-form-card-title">
                {editId ? '✏️ Edit Hazard' : '➕ Add Hazard'}
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="hz-field">
                  <label className="hz-label">Location *</label>
                  <input className="hz-input" placeholder="e.g. Site A, T.Nagar"
                    value={form.location} onChange={set('location')} required />
                </div>

                <div className="hz-coord-row">
                  <div className="hz-field">
                    <label className="hz-label">Latitude</label>
                    <input className="hz-input" type="number" step="any" placeholder="0.000000"
                      value={form.latitude} onChange={set('latitude')} />
                  </div>
                  <div className="hz-field">
                    <label className="hz-label">Longitude</label>
                    <input className="hz-input" type="number" step="any" placeholder="0.000000"
                      value={form.longitude} onChange={set('longitude')} />
                  </div>
                </div>

                <div className="hz-field">
                  <label className="hz-label">Description</label>
                  <textarea className="hz-textarea" placeholder="Describe the hazard…"
                    value={form.description} onChange={set('description')} />
                </div>

                <div className="hz-field">
                  <label className="hz-label">Risk Level *</label>
                  <select className="hz-select" value={form.riskLevel} onChange={set('riskLevel')}>
                    <option value="LOW">🟢 Low</option>
                    <option value="MEDIUM">🟡 Medium</option>
                    <option value="HIGH">🔴 High</option>
                  </select>
                </div>

                <div className="hz-btn-row">
                  <button type="submit" className="hz-btn-submit">
                    {editId ? '✓ Update Hazard' : '➕ Add Hazard'}
                  </button>
                  {editId && (
                    <button
                      type="button"
                      className="hz-btn-cancel"
                      onClick={() => {
                        setEditId(null);
                        setForm({ location: '', latitude: '', longitude: '', description: '', riskLevel: 'LOW' });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>

              </form>
            </div>
          </div>

          {/* ── TABLE ── */}
          <div className="hz-table-panel">
            <div className="hz-table-header">
              <h2 className="hz-table-title">
                All Hazard Sites
                {hazards.length > 0 && (
                  <span className="hz-count-badge">{hazards.length}</span>
                )}
              </h2>
            </div>

            {hazards.length === 0 ? (
              <div className="hz-empty">
                <div className="hz-empty-icon">🛡️</div>
                <p className="hz-empty-text">No hazards recorded yet.</p>
              </div>
            ) : (
              <table className="hz-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Location</th>
                    <th>Risk</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {hazards.map(h => {
                    const risk = riskMeta[h.riskLevel] || riskMeta.LOW;
                    return (
                      <tr key={h.hazardId}>
                        <td className="hz-td-id">#{h.hazardId}</td>
                        <td className="hz-td-location">{h.location}</td>
                        <td>
                          <span className={`hz-risk ${risk.cls}`}>
                            {risk.icon} {risk.label}
                          </span>
                        </td>
                        <td className="hz-td-desc">{h.description || '—'}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>
                          <button className="hz-btn-edit"  onClick={() => handleEdit(h)}>✎ Edit</button>
                          <button className="hz-btn-delete" onClick={() => handleDelete(h.hazardId)}>✕ Delete</button>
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

export default HazardManagement;