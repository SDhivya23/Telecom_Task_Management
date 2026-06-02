import React, { useEffect, useState } from 'react';
import EngineerMenu from '../menu/EngineerMenu';
import UserService from '../../services/UserService';
import { getUserId } from '../../utils/auth';
import Popup from '../shared/PopUp';

/* ─────────────────────────────────────────────────────────────────────────────
   GLOBAL STYLES  (same pattern as AdminAssign)
───────────────────────────────────────────────────────────────────────────── */
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .ep-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes ep-fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Page shell ── */
  .ep-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 28px 28px 52px;
    animation: ep-fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  /* ── Page header ── */
  .ep-page-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }
  .ep-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.25);
    flex-shrink: 0;
  }
  .ep-page-title {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
    margin: 0;
  }

  /* ── Card ── */
  .ep-card {
    background: #fff;
    border-radius: 18px;
    border: 1px solid rgba(59,91,219,0.08);
    box-shadow: 0 4px 24px rgba(59,91,219,0.08);
    max-width: 560px;
    overflow: hidden;
  }
  .ep-card-accent {
    height: 4px;
    background: linear-gradient(90deg, #3b5bdb, #7c3aed);
  }
  .ep-card-body { padding: 26px 28px; }

  /* ── Avatar row ── */
  .ep-avatar-row {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 26px;
    padding-bottom: 22px;
    border-bottom: 1px solid #f0f4ff;
  }
  .ep-avatar {
    width: 54px; height: 54px;
    border-radius: 14px;
    background: linear-gradient(135deg, #ede9fe, #dbeafe);
    border: 2px solid #c4b5fd;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; font-weight: 800; color: #7c3aed;
    flex-shrink: 0;
  }
  .ep-avatar-name {
    font-size: 16px; font-weight: 800; color: #111827; letter-spacing: -0.3px;
  }
  .ep-role-badge {
    display: inline-block;
    margin-top: 5px;
    font-size: 10px; font-weight: 700; letter-spacing: 0.8px;
    text-transform: uppercase;
    padding: 2px 10px; border-radius: 12px;
    background: #ede9fe; color: #7c3aed;
    border: 1px solid #c4b5fd;
  }
  .ep-edit-btn {
    margin-left: auto;
    padding: 8px 18px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none; border-radius: 9px;
    color: #fff; font-size: 12.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .ep-edit-btn:hover { transform: translateY(-1px); box-shadow: 0 7px 18px rgba(59,91,219,0.36); }

  /* ── View rows ── */
  .ep-info-row {
    display: flex;
    padding: 13px 0;
    border-bottom: 1px solid #f3f4f6;
    align-items: flex-start;
    gap: 12px;
  }
  .ep-info-row:last-child { border-bottom: none; }
  .ep-info-label {
    width: 130px;
    flex-shrink: 0;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #9ca3af;
    padding-top: 1px;
  }
  .ep-info-value {
    font-size: 13.5px;
    color: #111827;
    font-weight: 500;
    line-height: 1.5;
  }
  .ep-info-empty { color: #d1d5db; font-style: italic; }

  /* ── Form ── */
  .ep-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 20px;
  }
  .ep-form-full { grid-column: 1 / -1; }

  .ep-field { margin-bottom: 16px; }
  .ep-label {
    display: block;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9ca3af;
    margin-bottom: 6px;
  }
  .ep-input {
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
  .ep-input:focus {
    border-color: #3b5bdb;
    box-shadow: 0 0 0 3px rgba(59,91,219,0.1);
    background: #fff;
  }
  .ep-input::placeholder { color: #c4c9d4; }

  /* ── Coordinates sub-panel ── */
  .ep-coords-panel {
    grid-column: 1 / -1;
    margin-bottom: 16px;
    padding: 14px 16px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
  }
  .ep-coords-label {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9ca3af;
    margin: 0 0 12px;
  }
  .ep-coords-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  /* ── Form buttons ── */
  .ep-btn-row { display: flex; gap: 10px; margin-top: 6px; }
  .ep-btn-save {
    padding: 10px 22px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none; border-radius: 9px;
    color: #fff; font-size: 12.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
  }
  .ep-btn-save:hover { transform: translateY(-1px); box-shadow: 0 7px 18px rgba(59,91,219,0.36); }
  .ep-btn-cancel {
    padding: 10px 22px;
    background: transparent;
    border: 1.5px solid #e5e9f8;
    border-radius: 9px;
    color: #6b7280; font-size: 12.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: background 0.18s, transform 0.18s;
  }
  .ep-btn-cancel:hover { background: #f0f4ff; transform: translateY(-1px); }
`;

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */
const EngineerProfile = () => {
  const [profile, setProfile] = useState({});
  const [edit,    setEdit]    = useState(false);
  const [form,    setForm]    = useState({});
  const [popup,   setPopup]   = useState(null);
  const userService = UserService();
  const userId = getUserId();

  useEffect(() => {
    const fetch = async () => {
      const res = await userService.getProfile(userId);
      if (res) { setProfile(res); setForm(res); }
    };
    fetch();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await userService.updateProfile(form);
    if (res) {
      setProfile(res);
      setEdit(false);
      setPopup({ message: 'Profile updated successfully! A confirmation email has been sent.', type: 'success' });
    } else {
      setPopup({ message: 'Failed to update profile.', type: 'error' });
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const infoRows = [
    ['Name',       profile.name],
    ['Email',      profile.email],
    ['Phone',      profile.phone],
    ['Address',    profile.address],
    ['Role',       profile.role],
    ['Experience', profile.experience ? `${profile.experience} years` : null],
    ['Skill Set',  profile.skillSet],
  ];

  return (
    <div>
      <style>{globalStyle}</style>
      <EngineerMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}

      <div className="ep-page">

        {/* Page title */}
        <div className="ep-page-header">
          <div className="ep-page-title-icon">👤</div>
          <h1 className="ep-page-title">My Profile</h1>
        </div>

        {/* Card */}
        <div className="ep-card">
          <div className="ep-card-accent" />
          <div className="ep-card-body">

            {/* Avatar row */}
            <div className="ep-avatar-row">
              <div className="ep-avatar">
                {(profile.name || '?')[0].toUpperCase()}
              </div>
              <div>
                <div className="ep-avatar-name">{profile.name || '—'}</div>
                <div className="ep-role-badge">{profile.role || 'Engineer'}</div>
              </div>
              {!edit && (
                <button className="ep-edit-btn" onClick={() => setEdit(true)}>
                  ✎ Edit Profile
                </button>
              )}
            </div>

            {/* ── VIEW MODE ── */}
            {!edit && (
              <div>
                {infoRows.map(([k, v]) => (
                  <div className="ep-info-row" key={k}>
                    <span className="ep-info-label">{k}</span>
                    <span className={`ep-info-value ${!v ? 'ep-info-empty' : ''}`}>
                      {v || '—'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* ── EDIT MODE ── */}
            {edit && (
              <form onSubmit={handleUpdate}>
                <div className="ep-form-grid">

                  <div className="ep-form-full">
                    <div className="ep-field">
                      <label className="ep-label">Full Name</label>
                      <input className="ep-input" value={form.name || ''} onChange={set('name')} />
                    </div>
                  </div>

                  <div className="ep-field">
                    <label className="ep-label">Phone</label>
                    <input className="ep-input" value={form.phone || ''} onChange={set('phone')} />
                  </div>

                  <div className="ep-field">
                    <label className="ep-label">Experience (years)</label>
                    <input className="ep-input" type="number" value={form.experience || ''} onChange={set('experience')} />
                  </div>

                  <div className="ep-form-full">
                    <div className="ep-field">
                      <label className="ep-label">Address</label>
                      <input className="ep-input" value={form.address || ''} onChange={set('address')} />
                    </div>
                    <div className="ep-field">
                      <label className="ep-label">Skill Set</label>
                      <input className="ep-input" value={form.skillSet || ''} onChange={set('skillSet')} />
                    </div>
                  </div>

                  {/* Coordinates */}
                  <div className="ep-coords-panel">
                    <p className="ep-coords-label">📍 Home Location</p>
                    <div className="ep-coords-grid">
                      <div className="ep-field" style={{ margin: 0 }}>
                        <label className="ep-label">Latitude</label>
                        <input className="ep-input" type="number" step="any"
                          value={form.homeLat || ''} onChange={set('homeLat')} />
                      </div>
                      <div className="ep-field" style={{ margin: 0 }}>
                        <label className="ep-label">Longitude</label>
                        <input className="ep-input" type="number" step="any"
                          value={form.homeLng || ''} onChange={set('homeLng')} />
                      </div>
                    </div>
                  </div>

                </div>

                <div className="ep-btn-row">
                  <button type="submit" className="ep-btn-save">Save Changes</button>
                  <button type="button" className="ep-btn-cancel" onClick={() => setEdit(false)}>Cancel</button>
                </div>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineerProfile;