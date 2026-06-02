import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import { AuthLayout } from '../shared/AuthLayout';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    securityQuestion: '',
    securityAnswer: '',
  });
  const [error, setError]   = useState('');
  const navigate    = useNavigate();
  const authService = AuthService();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // Always USER role from register page
    const res = await authService.register({ ...form, role: 'USER' });
    if (res.success) {
      localStorage.setItem('pendingEmail', form.email);
      navigate('/verify-otp');
    } else {
      setError(res.message);
    }
  };

  return (
    <AuthLayout scrollable>
      {/* Icon */}
      <div className="sts-icon-wrap">📝</div>

      {/* Heading */}
      <div className="sts-title">Create account</div>
      <div className="sts-subtitle">
        Creating a <strong>User</strong> account. Engineers &amp; Admins are created by Admin.
      </div>

      {/* Error */}
      {error && <div className="sts-error">{error}</div>}

      {/* Form */}
      <form onSubmit={handleSubmit}>

        {/* Name + Email */}
        <div className="sts-grid-2">
          <div className="sts-group">
            <label className="sts-label">Full name *</label>
            <input
              className="sts-input"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ravi Kumar"
              required
            />
          </div>
          <div className="sts-group">
            <label className="sts-label">Email *</label>
            <input
              className="sts-input"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="ravi@gmail.com"
              required
            />
          </div>
        </div>

        {/* Phone + Address */}
        <div className="sts-grid-2">
          <div className="sts-group">
            <label className="sts-label">Phone *</label>
            <input
              className="sts-input"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
            />
          </div>
          <div className="sts-group">
            <label className="sts-label">Address</label>
            <input
              className="sts-input"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Whitefield, Bangalore"
            />
          </div>
        </div>

        <div className="sts-divider" />

        {/* Security Question */}
        <div className="sts-group">
          <label className="sts-label">Security question</label>
          <input
            className="sts-input"
            name="securityQuestion"
            value={form.securityQuestion}
            onChange={handleChange}
            placeholder="e.g. What is your pet's name?"
          />
        </div>

        {/* Security Answer */}
        <div className="sts-group">
          <label className="sts-label">Security answer</label>
          <input
            className="sts-input"
            name="securityAnswer"
            value={form.securityAnswer}
            onChange={handleChange}
            placeholder="Your answer (case-sensitive)"
          />
        </div>

        <button className="sts-btn" type="submit">
          Register &amp; send OTP →
        </button>
      </form>

      <div className="sts-link-row">
        Already have an account?
        <Link to="/login">Sign in</Link>
      </div>
    </AuthLayout>
  );
};

export default Register;