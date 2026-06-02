import React from 'react';

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Lora:ital,wght@0,600;1,500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #f0f4ff;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .auth-root {
    min-height: 100vh;
    display: flex;
    background: #f0f4ff;
  }

  /* ── LEFT PANEL ── */
  .auth-left {
    width: 44%;
    min-height: 100vh;
    background: linear-gradient(160deg, #1a1f5e 0%, #2d3494 45%, #1e4db7 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 52px;
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
  }

  .auth-left::before {
    content: '';
    position: absolute;
    width: 420px; height: 420px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.06);
    top: -100px; right: -140px;
  }
  .auth-left::after {
    content: '';
    position: absolute;
    width: 280px; height: 280px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.06);
    bottom: 60px; left: -80px;
  }

  .auth-left-glow {
    position: absolute;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,179,255,0.14), transparent 70%);
    top: 30%; left: 50%;
    transform: translateX(-50%);
    pointer-events: none;
  }

  .auth-brand {
    position: relative;
    z-index: 1;
    animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
  }
  .auth-brand-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
  }
  .auth-brand-icon {
    width: 44px; height: 44px;
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    backdrop-filter: blur(8px);
  }
  .auth-brand-name {
    font-size: 18px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.3px;
  }
  .auth-brand-sub {
    font-size: 11px;
    font-weight: 500;
    color: rgba(255,255,255,0.4);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: -2px;
  }

  .auth-left-body {
    position: relative;
    z-index: 1;
    animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both;
  }
  .auth-left-tagline {
    font-family: 'Lora', serif;
    font-style: italic;
    font-size: 34px;
    font-weight: 500;
    color: #ffffff;
    line-height: 1.28;
    margin-bottom: 20px;
    letter-spacing: -0.3px;
  }
  .auth-left-tagline span {
    color: #63b3ff;
    font-style: normal;
    font-weight: 600;
  }
  .auth-left-desc {
    font-size: 13.5px;
    color: rgba(255,255,255,0.55);
    line-height: 1.7;
    margin-bottom: 36px;
    max-width: 320px;
  }

  .auth-features {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 36px;
  }
  .auth-feature-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 14px 16px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    backdrop-filter: blur(6px);
    transition: background 0.2s;
  }
  .auth-feature-item:hover { background: rgba(255,255,255,0.09); }
  .auth-feature-icon {
    font-size: 20px;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .auth-feature-text h4 {
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 2px;
  }
  .auth-feature-text p {
    font-size: 12px;
    color: rgba(255,255,255,0.45);
    line-height: 1.5;
  }

  .auth-stats {
    display: flex;
    gap: 24px;
  }
  .auth-stat {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .auth-stat-value {
    font-size: 22px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.5px;
  }
  .auth-stat-label {
    font-size: 11px;
    color: rgba(255,255,255,0.4);
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .auth-left-footer {
    position: relative;
    z-index: 1;
    font-size: 11px;
    color: rgba(255,255,255,0.25);
    letter-spacing: 1.2px;
    text-transform: uppercase;
    animation: fadeIn 1s 0.5s both;
  }

  /* ── RIGHT PANEL ── */
  .auth-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 48px;
    background: #f0f4ff;
    position: relative;
  }
  .auth-right::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 40% at 80% 10%, rgba(99,179,255,0.08), transparent),
      radial-gradient(ellipse 50% 50% at 10% 90%, rgba(167,139,250,0.07), transparent);
    pointer-events: none;
  }

  .auth-form-card {
    position: relative;
    z-index: 1;
    background: #ffffff;
    border-radius: 24px;
    padding: 44px 40px;
    width: 100%;
    max-width: 420px;
    box-shadow:
      0 2px 4px rgba(0,0,0,0.03),
      0 12px 40px rgba(30,77,183,0.09),
      0 1px 0 rgba(255,255,255,0.8) inset;
    border: 1px solid rgba(30,77,183,0.07);
    animation: fadeUp 0.55s cubic-bezier(0.16,1,0.3,1) 0.05s both;
  }

  .auth-form-card-scroll {
    max-height: 88vh;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #e0e7ff transparent;
  }
  .auth-form-card-scroll::-webkit-scrollbar { width: 4px; }
  .auth-form-card-scroll::-webkit-scrollbar-thumb {
    background: #c7d2fe;
    border-radius: 4px;
  }

  /* ── Shared form styles used by Login / Register / ForgotPassword ── */
  .sts-icon-wrap {
    width: 52px; height: 52px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    margin-bottom: 22px;
    box-shadow: 0 8px 20px rgba(59,91,219,0.28);
  }
  .sts-title {
    font-size: 24px;
    font-weight: 800;
    color: #111827;
    margin-bottom: 4px;
    letter-spacing: -0.5px;
  }
  .sts-subtitle {
    font-size: 13px;
    color: #9ca3af;
    margin-bottom: 30px;
    line-height: 1.5;
  }
  .sts-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    color: #6b7280;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    margin-bottom: 7px;
  }
  .sts-group { margin-bottom: 16px; }

  .sts-input, .sts-select, .sts-textarea {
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
    resize: none;
  }
  .sts-input::placeholder, .sts-textarea::placeholder {
    color: #c4c9d9;
    font-size: 13px;
  }
  .sts-input:focus, .sts-select:focus, .sts-textarea:focus {
    border-color: #3b5bdb;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(59,91,219,0.1);
  }
  .sts-select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239ca3af' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 36px;
    cursor: pointer;
  }

  .sts-btn {
    width: 100%;
    padding: 13px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none;
    border-radius: 11px;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    letter-spacing: 0.2px;
    margin-top: 6px;
    transition: transform 0.18s, box-shadow 0.18s, opacity 0.18s;
    box-shadow: 0 6px 18px rgba(59,91,219,0.3);
  }
  .sts-btn:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(59,91,219,0.38);
  }
  .sts-btn:active:not(:disabled) { transform: translateY(0); }
  .sts-btn:disabled { opacity: 0.65; cursor: not-allowed; }

  .sts-error {
    font-size: 12.5px;
    color: #dc2626;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 9px 13px;
    margin-bottom: 12px;
    font-weight: 500;
  }
  .sts-info-box {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 8px;
    padding: 10px 14px;
    margin-bottom: 14px;
    font-size: 13px;
    color: #1d4ed8;
    line-height: 1.55;
  }
  .sts-divider {
    height: 1px;
    background: #f1f3fb;
    margin: 22px 0;
  }
  .sts-link-row {
    text-align: center;
    font-size: 13px;
    color: #9ca3af;
    margin-top: 18px;
  }
  .sts-link-row a {
    color: #3b5bdb;
    font-weight: 700;
    text-decoration: none;
    margin-left: 4px;
  }
  .sts-link-row a:hover { text-decoration: underline; }

  .sts-forgot-row {
    text-align: right;
    margin-top: -4px;
    margin-bottom: 18px;
  }
  .sts-forgot-row a {
    font-size: 12px;
    color: #6b7280;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }
  .sts-forgot-row a:hover { color: #3b5bdb; }

  .sts-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  /* ── Step indicator (ForgotPassword) ── */
  .sts-step-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 24px;
  }
  .sts-step-dot {
    width: 30px; height: 30px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700;
    flex-shrink: 0;
    transition: all 0.25s;
  }
  .sts-step-dot.done   { background: linear-gradient(135deg, #3b5bdb, #7c3aed); color: #fff; }
  .sts-step-dot.active { background: linear-gradient(135deg, #3b5bdb, #7c3aed); color: #fff; box-shadow: 0 0 0 4px rgba(59,91,219,0.18); }
  .sts-step-dot.idle   { background: #f3f4f6; color: #9ca3af; border: 1.5px solid #e5e9f8; }
  .sts-step-line       { flex: 1; height: 2px; background: #e5e9f8; border-radius: 2px; }
  .sts-step-line.done  { background: linear-gradient(90deg, #3b5bdb, #7c3aed); }

  /* ── Password strength ── */
  .sts-pw-bars   { display: flex; gap: 4px; margin-top: 7px; }
  .sts-pw-bar    { height: 3px; flex: 1; border-radius: 2px; background: #e5e9f8; transition: background 0.2s; }
  .sts-pw-weak   { background: #ef4444; }
  .sts-pw-medium { background: #f59e0b; }
  .sts-pw-strong { background: #10b981; }
  .sts-pw-label  { font-size: 11px; margin-top: 5px; color: #9ca3af; }

  /* ── Responsive ── */
  @media (max-width: 860px) {
    .auth-left { display: none; }
    .auth-right { padding: 24px 20px; }
    .auth-form-card { padding: 32px 24px; }
  }
`;

const features = [
  {
    icon: '⚡',
    title: 'Real-Time Dispatch',
    desc: 'Assign and track engineers across Bangalore instantly with smart routing.',
  },
  {
    icon: '📡',
    title: 'Live Fault Monitoring',
    desc: 'Monitor network faults, fiber cuts, and outages as they happen.',
  },
  {
    icon: '🗂️',
    title: 'End-to-End Ticketing',
    desc: 'From open ticket to resolved — full lifecycle managed in one place.',
  },
];

export const AuthLayout = ({ children, scrollable = false }) => (
  <>
    <style>{globalStyle}</style>
    <div className="auth-root">

      {/* ── LEFT PANEL ── */}
      <div className="auth-left">
        <div className="auth-left-glow" />

        {/* Brand */}
        <div className="auth-brand">
          <div className="auth-brand-logo">
            <div className="auth-brand-icon">📶</div>
            <div>
              <div className="auth-brand-name">SwiftLink Telecom</div>
              <div className="auth-brand-sub">Field Operations</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="auth-left-body">
          <h1 className="auth-left-tagline">
            Connecting<br />
            <span>Bangalore</span>,<br />
            one field at a time.
          </h1>
          <p className="auth-left-desc">
            SwiftLink's Field Service Platform empowers engineers, admins, and
            users to collaborate seamlessly — from installation requests to
            fault resolution, all in real time.
          </p>

          <div className="auth-features">
            {features.map((f, i) => (
              <div className="auth-feature-item" key={i}>
                <div className="auth-feature-icon">{f.icon}</div>
                <div className="auth-feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="auth-stats">
            <div className="auth-stat">
              <span className="auth-stat-value">2,400+</span>
              <span className="auth-stat-label">Tickets Resolved</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-value">180+</span>
              <span className="auth-stat-label">Engineers</span>
            </div>
            <div className="auth-stat">
              <span className="auth-stat-value">99.2%</span>
              <span className="auth-stat-label">Uptime SLA</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="auth-left-footer">
          STS · Field Ops v2.0 · © 2025 SwiftLink
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="auth-right">
        <div className={`auth-form-card ${scrollable ? 'auth-form-card-scroll' : ''}`}>
          {children}
        </div>
      </div>

    </div>
  </>
);

export default AuthLayout;