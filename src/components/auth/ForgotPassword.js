import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { AuthLayout } from '../shared/AuthLayout';

const ForgotPassword = () => {
  const [step, setStep]               = useState(1); 
  const [email, setEmail]             = useState('');
  const [question, setQuestion]       = useState('');
  const [answer, setAnswer]           = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwStrength, setPwStrength]   = useState(0);
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const navigate    = useNavigate();
  const authService = AuthService();

  const calcStrength = (val) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    setPwStrength(score);
    setNewPassword(val);
  };

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][pwStrength] || '';
  const strengthClass = pwStrength <= 1 ? 'sts-pw-weak' : pwStrength <= 2 ? 'sts-pw-medium' : 'sts-pw-strong';

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await authService.getSecurityQuestion(email);
    setLoading(false);
    if (res?.securityQuestion) {
      setQuestion(res.securityQuestion);
      setStep(2);
    } else {
      setError(res?.message || 'Email not found. Please check and try again.');
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const res = await authService.resetPassword({ email, answer, newPassword });
    setLoading(false);
    if (res.success) {
      alert('Password reset successfully! Please login.');
      navigate('/login');
    } else {
      setError(res.message || 'Reset failed. Please check your answer.');
    }
  };

  return (
    <AuthLayout>
      {/* Icon */}
      <div className="sts-icon-wrap">🔑</div>

      {/* Heading */}
      <div className="sts-title">Reset password</div>
      <div className="sts-subtitle">
        We'll verify your identity before resetting your password.
      </div>

      {/* ── Step indicator ── */}
      <div className="sts-step-row">
        <div className={`sts-step-dot ${step > 1 ? 'done' : step === 1 ? 'active' : 'idle'}`}>
          {step > 1 ? '✓' : '1'}
        </div>
        <div className={`sts-step-line ${step > 1 ? 'done' : ''}`} />
        <div className={`sts-step-dot ${step > 2 ? 'done' : step === 2 ? 'active' : 'idle'}`}>
          {step > 2 ? '✓' : '2'}
        </div>
        <div className={`sts-step-line ${step > 2 ? 'done' : ''}`} />
        <div className={`sts-step-dot ${step === 3 ? 'active' : 'idle'}`}>3</div>
      </div>

      {/* ── Error ── */}
      {error && <div className="sts-error">{error}</div>}

      {/* ── Step 1: Email ── */}
      {step === 1 && (
        <form onSubmit={handleEmailSubmit}>
          <div className="sts-group">
            <label className="sts-label">Registered email</label>
            <input
              className="sts-input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@swiftlink.in"
              required
              autoFocus
            />
          </div>
          <button className="sts-btn" type="submit" disabled={loading}>
            {loading ? '⏳ Checking...' : 'Get security question →'}
          </button>
        </form>
      )}

      {/* ── Step 2: Security question answer ── */}
      {step === 2 && (
        <form onSubmit={(e) => { e.preventDefault(); setError(''); setStep(3); }}>
          <div className="sts-info-box">
            <strong>Security question:</strong><br />{question}
          </div>
          <div className="sts-group">
            <label className="sts-label">Your answer</label>
            <input
              className="sts-input"
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              placeholder="Answer (case-sensitive)"
              required
              autoFocus
            />
          </div>
          <button className="sts-btn" type="submit">
            Verify answer →
          </button>
        </form>
      )}

      {/* ── Step 3: New password ── */}
      {step === 3 && (
        <form onSubmit={handleReset}>
          <div className="sts-group">
            <label className="sts-label">New password</label>
            <input
              className="sts-input"
              type="password"
              value={newPassword}
              onChange={e => calcStrength(e.target.value)}
              placeholder="Min 8 characters"
              required
              autoFocus
            />
            {/* Strength bars */}
            {newPassword.length > 0 && (
              <>
                <div className="sts-pw-bars">
                  {[1, 2, 3, 4].map(i => (
                    <div
                      key={i}
                      className={`sts-pw-bar ${i <= pwStrength ? strengthClass : ''}`}
                    />
                  ))}
                </div>
                <div className="sts-pw-label">{strengthLabel}</div>
              </>
            )}
          </div>

          <div className="sts-group">
            <label className="sts-label">Confirm new password</label>
            <input
              className="sts-input"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Repeat new password"
              required
            />
          </div>

          <button className="sts-btn" type="submit" disabled={loading}>
            {loading ? '⏳ Resetting...' : 'Reset password'}
          </button>
        </form>
      )}

      <div className="sts-link-row" style={{ marginTop: 18 }}>
        <Link to="/login">← Back to login</Link>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;