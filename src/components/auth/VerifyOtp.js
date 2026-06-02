import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { AuthLayout } from '../shared/AuthLayout';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const authService = AuthService();

  // ✅ Read email from URL param first (works across devices),
  //    fall back to localStorage for backward compatibility (e.g. self-registration flow)
  const email = searchParams.get('email') || localStorage.getItem('pendingEmail');

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('No email found. Please use the setup link sent by your admin.');
      return;
    }

    setLoading(true);
    const res = await authService.verifyOtp(email, otp);
    setLoading(false);

    if (res.success) {
      // Pass email forward via URL so SetPassword also works cross-device
      navigate(`/set-password?email=${encodeURIComponent(email)}`);
    } else {
      setError(res.message || 'Invalid OTP. Please try again.');
    }
  };

  return (
    <AuthLayout>

      <div className="sts-icon-wrap">📬</div>
      <h2 className="sts-title">Verify OTP</h2>
      <p className="sts-subtitle">
        A 6-digit code was sent to<br />
        <strong style={{ color: '#3b5bdb' }}>{email || 'your email'}</strong>
      </p>

      {/* OTP hint box */}
      <div style={{
        background: '#eff6ff',
        border: '1px solid #bfdbfe',
        borderRadius: 10,
        padding: '12px 16px',
        marginBottom: 22,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <span style={{ fontSize: 18 }}>💡</span>
        <span style={{ fontSize: 12, color: '#3b82f6', fontWeight: 500 }}>
          Check your inbox (and spam folder). The OTP expires in 10 minutes.
        </span>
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
          ⚠️ No email detected. Please open the exact setup link your admin shared with you.
        </div>
      )}

      <form onSubmit={handleVerify}>

        <div className="sts-group">
          <label className="sts-label">Enter OTP</label>
          <input
            className="sts-input"
            value={otp}
            onChange={e => setOtp(e.target.value)}
            placeholder="- - - - - -"
            required
            maxLength={6}
            style={{
              fontSize: 22,
              letterSpacing: 10,
              textAlign: 'center',
              fontWeight: 700,
            }}
          />
        </div>

        {error && <p className="sts-error">⚠️ {error}</p>}

        <button
          type="submit"
          className="sts-btn"
          disabled={loading || !email}
        >
          {loading ? 'Verifying...' : 'Verify & Continue →'}
        </button>

      </form>

      <p className="sts-link-row" style={{ marginTop: 20 }}>
        Didn't receive the code?
        <a href="/login" style={{ color: '#3b5bdb', fontWeight: 700, marginLeft: 4, textDecoration: 'none' }}>
          Contact your admin
        </a>
      </p>

    </AuthLayout>
  );
};

export default VerifyOtp;