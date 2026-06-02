import React, { useState } from 'react';
import AdminMenu from '../menu/AdminMenu';
import AuthService from '../../services/AuthService';
import Popup from '../shared/PopUp';

const AdminCreateUser = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', role: 'ENGINEER',
    experience: '', skillSet: '', homeLat: '', homeLng: '',
    securityQuestion: '', securityAnswer: ''
  });
  const [step, setStep] = useState(1); // 1=form, 2=success
  const [popup, setPopup] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const authService = AuthService();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({
      name: '', email: '', phone: '', address: '', role: 'ENGINEER',
      experience: '', skillSet: '', homeLat: '', homeLng: '',
      securityQuestion: '', securityAnswer: ''
    });
    setCopied(false);
  };

  const getVerifyLink = () =>
    `${window.location.origin}/verify-otp?email=${encodeURIComponent(form.email)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(getVerifyLink()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { ...form };
    if (form.experience) payload.experience = parseInt(form.experience);
    if (form.homeLat)    payload.homeLat    = parseFloat(form.homeLat);
    if (form.homeLng)    payload.homeLng    = parseFloat(form.homeLng);

    const res = await authService.register(payload);
    setLoading(false);

    if (res.success) {
      // Do NOT store email in localStorage — the new user visits from their own device
      setPopup({
        message: `✅ ${form.role} account created! OTP sent to ${form.email}. Share the setup link with them.`,
        type: 'success'
      });
      setStep(2);
    } else {
      setPopup({ message: res.message || 'Failed to create user', type: 'error' });
    }
  };

  return (
    <div>
      <AdminMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}

      <div className="page">
        <div className="card" style={{ maxWidth: 520 }}>
          <h2>➕ Create New User</h2>
          <p style={{ color: '#777', fontSize: 13, marginBottom: 18 }}>
            As admin, you can create Engineer or Admin accounts. The user will receive an OTP
            to verify and set their password.
          </p>

          {/* ── STEP 1: Registration form ── */}
          {step === 1 && (
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Role *</label>
                <select name="role" value={form.role} onChange={handleChange}>
                  <option value="ENGINEER">Engineer</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              <div className="form-group">
                <label>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email" />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone" />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
              </div>

              {form.role === 'ENGINEER' && (
                <>
                  <div className="form-group">
                    <label>Experience (years)</label>
                    <input name="experience" type="number" value={form.experience} onChange={handleChange} placeholder="e.g. 3" />
                  </div>

                  <div className="form-group">
                    <label>Skill Set</label>
                    <input name="skillSet" value={form.skillSet} onChange={handleChange} placeholder="e.g. Fiber Repair, 5G" />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div className="form-group">
                      <label>Home Latitude</label>
                      <input name="homeLat" type="number" step="any" value={form.homeLat} onChange={handleChange} placeholder="Lat" />
                    </div>
                    <div className="form-group">
                      <label>Home Longitude</label>
                      <input name="homeLng" type="number" step="any" value={form.homeLng} onChange={handleChange} placeholder="Lng" />
                    </div>
                  </div>
                </>
              )}

              <div className="form-group">
                <label>Security Question</label>
                <input name="securityQuestion" value={form.securityQuestion} onChange={handleChange}
                  placeholder="e.g. What is your mother's maiden name?" />
              </div>

              <div className="form-group">
                <label>Security Answer</label>
                <input name="securityAnswer" value={form.securityAnswer} onChange={handleChange} placeholder="Answer" />
              </div>

              <button type="submit" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Creating...' : `Create ${form.role} Account`}
              </button>
            </form>
          )}

          {/* ── STEP 2: Success + share link ── */}
          {step === 2 && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h3>{form.role} account created for {form.name}</h3>
              <p style={{ color: '#555', marginTop: 8, fontSize: 13 }}>
                An OTP has been sent to <b>{form.email}</b>.<br />
                Share the link below with <b>{form.name}</b> so they can verify their OTP
                and set a password from their own device.
              </p>

              {/* Copyable setup link */}
              <div style={{
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                borderRadius: 8,
                padding: '10px 14px',
                marginTop: 18,
                fontSize: 12,
                wordBreak: 'break-all',
                textAlign: 'left',
                color: '#334155',
                fontFamily: 'monospace',
              }}>
                {getVerifyLink()}
              </div>

              <button
                onClick={handleCopy}
                style={{
                  marginTop: 10,
                  width: '100%',
                  background: copied ? '#16a34a' : undefined,
                  transition: 'background 0.3s',
                }}
              >
                {copied ? '✅ Copied!' : '📋 Copy Setup Link'}
              </button>

              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 10 }}>
                💡 The OTP expires in <b>10 minutes</b>. Ask the user to open the link promptly.
              </p>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20 }}>
                <button onClick={() => { setStep(1); resetForm(); }}>
                  Create Another
                </button>
                <a href="/admin/dashboard">
                  <button style={{ background: '#757575' }}>Back to Dashboard</button>
                </a>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminCreateUser;