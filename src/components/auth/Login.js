import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { saveUser, getRedirectPath } from '../../utils/auth';
import { AuthLayout } from '../shared/AuthLayout';

const Login = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate    = useNavigate();
  const authService = AuthService();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await authService.login(email, password);
    setLoading(false);
    if (res && res.token) {
      saveUser(res);
      navigate(getRedirectPath(res.role));
    } else {
      setError(res?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <AuthLayout>
      {/* Icon */}
      <div className="sts-icon-wrap">🔐</div>

      {/* Heading */}
      <div className="sts-title">Welcome back</div>
      <div className="sts-subtitle">Sign in to SwiftLink Field Operations</div>

      {/* Error */}
      {error && <div className="sts-error">{error}</div>}

      {/* Form */}
      <form onSubmit={handleLogin}>
        <div className="sts-group">
          <label className="sts-label">Email</label>
          <input
            className="sts-input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="engineer@swiftlink.in"
            required
            autoFocus
          />
        </div>

        <div className="sts-group">
          <label className="sts-label">Password</label>
          <input
            className="sts-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="sts-forgot-row">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <button className="sts-btn" type="submit" disabled={loading}>
          {loading ? '⏳ Signing in...' : 'Sign in →'}
        </button>
      </form>

      <div className="sts-link-row">
        New user?
        <Link to="/register">Register here</Link>
      </div>
    </AuthLayout>
  );
};

export default Login;