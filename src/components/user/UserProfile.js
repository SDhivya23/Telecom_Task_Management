import React, { useEffect, useState } from 'react';
import UserMenu from '../menu/UserMenu';
import UserService from '../../services/UserService';
import { getUserId, getUserRole } from '../../utils/auth';
import Popup from '../shared/PopUp';

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .up-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .up-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 32px 28px 48px;
    animation: fadeUp 0.45s cubic-bezier(0.16,1,0.3,1) both;
  }

  .up-page-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }

  .up-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.25);
  }

  .up-page-title {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
  }

  /* ── Card ── */
  .up-card {
    background: #fff;
    border-radius: 20px;
    border: 1px solid rgba(59,91,219,0.07);
    box-shadow: 0 4px 24px rgba(59,91,219,0.08);
    padding: 0;
    max-width: 540px;
    overflow: hidden;
  }

  /* Avatar header strip */
  .up-card-header {
    background: linear-gradient(135deg, #3b5bdb 0%, #7c3aed 100%);
    padding: 28px 32px 52px;
    position: relative;
  }
  .up-avatar {
    width: 72px; height: 72px;
    border-radius: 50%;
    background: rgba(255,255,255,0.18);
    border: 3px solid rgba(255,255,255,0.35);
    display: flex; align-items: center; justify-content: center;
    font-size: 28px;
    color: #fff;
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 10px;
  }
  .up-header-name {
    font-size: 18px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 4px;
  }
  .up-role-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: rgba(255,255,255,0.18);
    border: 1px solid rgba(255,255,255,0.28);
    border-radius: 20px;
    padding: 3px 12px;
    font-size: 11px;
    font-weight: 700;
    color: rgba(255,255,255,0.9);
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  /* ── Profile view ── */
  .up-body { padding: 32px; }

  .up-section-title {
    font-size: 11px;
    font-weight: 700;
    color: #9ca3af;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .up-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 24px;
  }

  .up-info-item {
    background: #f8f9ff;
    border: 1px solid #eef0fb;
    border-radius: 12px;
    padding: 14px 16px;
  }

  .up-info-key {
    font-size: 11px;
    font-weight: 700;
    color: #9ca3af;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .up-info-val {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    word-break: break-word;
  }

  .up-info-val.empty { color: #d1d5db; font-style: italic; font-weight: 400; }

  .up-divider { height: 1px; background: #f1f3fb; margin: 20px 0; }

  .up-edit-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 11px 22px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none;
    border-radius: 11px;
    color: #fff;
    font-size: 13.5px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 5px 16px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
  }
  .up-edit-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 22px rgba(59,91,219,0.36);
  }

  /* ── Form ── */
  .up-label {
    display: block;
    font-size: 11.5px;
    font-weight: 700;
    color: #6b7280;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    margin-bottom: 7px;
  }
  .up-group { margin-bottom: 16px; }

  .up-input {
    width: 100%;
    padding: 12px 15px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
    color: #111827;
    font-size: 13.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
    outline: none;
  }
  .up-input::placeholder { color: #c4c9d9; font-size: 13px; }
  .up-input:focus {
    border-color: #3b5bdb;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(59,91,219,0.1);
  }

  .up-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  .up-engineer-section {
    background: #f8faff;
    border: 1.5px dashed #c7d2fe;
    border-radius: 12px;
    padding: 18px;
    margin-bottom: 16px;
  }
  .up-engineer-section-title {
    font-size: 11px;
    font-weight: 700;
    color: #3b5bdb;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .up-btn-primary {
    padding: 12px 24px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 13.5px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 5px 16px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .up-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(59,91,219,0.36); }

  .up-btn-secondary {
    padding: 12px 20px;
    background: #f3f4f6;
    border: 1.5px solid #e5e7eb;
    border-radius: 10px;
    color: #374151;
    font-size: 13.5px;
    font-weight: 600;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: background 0.18s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .up-btn-secondary:hover { background: #e9eaf0; }
`;

const fieldIcons = {
  Name: '👤', Email: '📧', Phone: '📞', Address: '📍', Role: '🏷️',
};

const UserProfile = () => {
  const [profile, setProfile] = useState({});
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({});
  const [popup, setPopup] = useState(null);

  const userService = UserService();
  const userId = getUserId();
  const isEngineer = getUserRole() === 'ENGINEER';

  const showPopup = (message, type = 'success') => {
    setPopup({ message, type });
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await userService.getProfile(userId);
      if (res) {
        setProfile(res);
        setForm(res);
      }
    };
    fetch();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    showPopup("⏳ Updating profile...", "info");

    try {
      const res = await userService.updateProfile(form);

      if (res) {
        setProfile(res);
        setEdit(false);
        showPopup("✅ Profile updated successfully");
      } else {
        showPopup("❌ Update failed", "error");
      }
    } catch (err) {
      showPopup("❌ Server error", "error");
    }
  };

  const initials = profile.name
    ? profile.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const infoRows = [
    ['Name', profile.name],
    ['Email', profile.email],
    ['Phone', profile.phone],
    ['Address', profile.address],
    ['Role', profile.role],
  ];

  return (
    <div>
      <style>{globalStyle}</style>
      <UserMenu />

      {popup && (
        <Popup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}

      <div className="up-page">

        <div className="up-page-header">
          <div className="up-page-title-icon">👤</div>
          <div className="up-page-title">My Profile</div>
        </div>

        <div className="up-card">

          {/* Header strip with avatar */}
          <div className="up-card-header">
            <div className="up-avatar">{initials}</div>
            <div className="up-header-name">{profile.name || 'User'}</div>
            <span className="up-role-chip">
              {profile.role === 'ENGINEER' ? '🔧' : profile.role === 'ADMIN' ? '🛡️' : '👤'}
              &nbsp;{profile.role || 'USER'}
            </span>
          </div>

          <div className="up-body">

            {/* ── VIEW MODE ── */}
            {!edit ? (
              <>
                <p className="up-section-title">Account Details</p>
                <div className="up-info-grid">
                  {infoRows.map(([k, v]) => (
                    <div className="up-info-item" key={k}>
                      <div className="up-info-key">
                        {fieldIcons[k]} {k}
                      </div>
                      <div className={`up-info-val${!v ? ' empty' : ''}`}>
                        {v || '—'}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="up-edit-btn" onClick={() => setEdit(true)}>
                  ✏️ Edit Profile
                </button>
              </>
            ) : (

              /* ── EDIT MODE ── */
              <form onSubmit={handleUpdate}>
                <p className="up-section-title">Edit Details</p>

                <div className="up-group">
                  <label className="up-label">Name</label>
                  <input className="up-input" value={form.name || ''}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name" />
                </div>

                <div className="up-group">
                  <label className="up-label">Phone</label>
                  <input className="up-input" value={form.phone || ''}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone number" />
                </div>

                <div className="up-group">
                  <label className="up-label">Address</label>
                  <input className="up-input" value={form.address || ''}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    placeholder="Your address" />
                </div>

                {isEngineer && (
                  <div className="up-engineer-section">
                    <div className="up-engineer-section-title">🔧 Engineer Details</div>

                    <div className="up-group">
                      <label className="up-label">Experience (years)</label>
                      <input className="up-input" type="number"
                        value={form.experience || ''}
                        onChange={e => setForm({ ...form, experience: e.target.value })}
                        placeholder="Years of experience" />
                    </div>

                    <div className="up-group">
                      <label className="up-label">Skill Set</label>
                      <input className="up-input" value={form.skillSet || ''}
                        onChange={e => setForm({ ...form, skillSet: e.target.value })}
                        placeholder="e.g. Fiber Repair, Installation" />
                    </div>

                    <div className="up-grid-2">
                      <div className="up-group">
                        <label className="up-label">Home Latitude</label>
                        <input className="up-input" type="number" step="any"
                          value={form.homeLat || ''}
                          onChange={e => setForm({ ...form, homeLat: e.target.value })}
                          placeholder="12.9716" />
                      </div>
                      <div className="up-group">
                        <label className="up-label">Home Longitude</label>
                        <input className="up-input" type="number" step="any"
                          value={form.homeLng || ''}
                          onChange={e => setForm({ ...form, homeLng: e.target.value })}
                          placeholder="77.5946" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="up-divider" />

                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="submit" className="up-btn-primary">
                    💾 Save Changes
                  </button>
                  <button type="button" className="up-btn-secondary"
                    onClick={() => setEdit(false)}>
                    ✕ Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;