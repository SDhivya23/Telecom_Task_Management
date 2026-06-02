import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, getUserRole, getRedirectPath } from '../../utils/auth';
import { AuthLayout } from '../shared/AuthLayout.js';

const Home = () => {
  const navigate = useNavigate();


  return (
    <AuthLayout>

      <div className="sts-icon-wrap">📶</div>
      <h2 className="sts-title">Field Service Portal</h2>
      <p className="sts-subtitle">
        Sign in to manage tickets, assignments, and engineer operations across Bangalore.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        <Link to="/login" style={{ display: 'block', textDecoration: 'none' }}>
          <button className="sts-btn" style={{ marginTop: 0 }}>
            Login to Portal →
          </button>
        </Link>

        <Link to="/register" style={{ display: 'block', textDecoration: 'none' }}>
          <button className="sts-btn" style={{
            marginTop: 0,
            background: 'transparent',
            border: '1.5px solid #e5e9f8',
            color: '#3b5bdb',
            boxShadow: 'none',
          }}>
            Create Account
          </button>
        </Link>
      </div>

      <div className="sts-divider" />

      <Link
        to="/forgot-password"
        style={{
          display: 'block',
          textAlign: 'center',
          fontSize: 12,
          color: '#9ca3af',
          textDecoration: 'none',
          fontWeight: 500,
          letterSpacing: '0.3px',
          transition: 'color 0.2s',
        }}
      >
        Forgot your password?
      </Link>

      <p style={{
        textAlign: 'center',
        fontSize: 11,
        color: '#d1d5db',
        marginTop: 28,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        fontFamily: 'monospace',
      }}>
        STS · FIELD OPS v2.0
      </p>

    </AuthLayout>
  );
};

export default Home;