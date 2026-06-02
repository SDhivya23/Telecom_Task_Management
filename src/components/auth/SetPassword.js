import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { AuthLayout } from '../shared/AuthLayout';

const SetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const authService = AuthService();

  // ✅ Read email from URL param first (works cross-device),
  //    fall back to localStorage for backward compatibility (e.g. self-registration flow)
  const email = searchParams.get('email') || localStorage.getItem('pendingEmail');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('No email found. Please restart from the setup link your admin shared.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const res = await authService.setPassword(email, password, confirmPassword);
    setLoading(false);

    if (res.success) {
      // Clean up localStorage in case it was set during a self-registration flow
      localStorage.removeItem('pendingEmail');
      alert('Registration complete! Please login.');
      navigate('/login');
    } else {
      setError(res.message || 'Failed to set password');
    }
  };

  return (
    <AuthLayout>

      <div className="sts-icon-wrap">🔒</div>
      <h2 className="sts-title">Set Password</h2>
      <p className="sts-subtitle">
        Almost there! Create a strong password for<br />
        <strong style={{ color: '#3b5bdb' }}>{email || 'your account'}</strong>
      </p>

      {/* Password rules hint */}
      <div style={{
        background: '#f0fdf4',
        border: '1px solid #bbf7d0',
        borderRadius: 10,
        padding: '12px 16px',
        marginBottom: 22,
        fontSize: 12,
        color: '#16a34a',
        fontWeight: 500,
        lineHeight: 1.7,
      }}>
        ✅ Min 8 characters &nbsp;·&nbsp; uppercase &nbsp;·&nbsp; lowercase &nbsp;·&nbsp; number &nbsp;·&nbsp; special char
      </div>

      {/* Show warning if email missing from URL */}
      {!email && (
        <div style={{
          background: '#fff7ed',
          border: '1px solid #fed7aa',
          borderRadius: 10,
          padding: '12px 16px',
          marginBottom: 16,
          fontSize: 12,
          color: '#c2410c',
          fontWeight: 500,
        }}>
          ⚠️ Session expired or invalid link. Please go back and verify your OTP again.
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="sts-group">
          <label className="sts-label">New Password</label>
          <input
            className="sts-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Create a strong password"
            required
            disabled={!email}
          />
        </div>

        <div className="sts-group">
          <label className="sts-label">Confirm Password</label>
          <input
            className="sts-input"
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Repeat your password"
            required
            disabled={!email}
          />
        </div>

        {/* Match indicator */}
        {confirmPassword && (
          <p style={{
            fontSize: 12,
            fontWeight: 600,
            marginBottom: 12,
            marginTop: -4,
            color: password === confirmPassword ? '#16a34a' : '#dc2626',
          }}>
            {password === confirmPassword ? '✅ Passwords match' : '❌ Passwords do not match'}
          </p>
        )}

        {error && <p className="sts-error">⚠️ {error}</p>}

        <button
          type="submit"
          className="sts-btn"
          disabled={loading || !email}
        >
          {loading ? 'Saving...' : 'Set Password & Finish →'}
        </button>

      </form>

      <p className="sts-link-row" style={{ marginTop: 20 }}>
        Something wrong?
        <a
          href={email ? `/verify-otp?email=${encodeURIComponent(email)}` : '/login'}
          style={{ color: '#3b5bdb', fontWeight: 700, marginLeft: 4, textDecoration: 'none' }}
        >
          Go back
        </a>
      </p>

    </AuthLayout>
  );
};

export default SetPassword;