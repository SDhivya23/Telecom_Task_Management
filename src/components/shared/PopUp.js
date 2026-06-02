import React, { useEffect } from 'react';

const Popup = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: { bg: '#e8f5e9', border: '#4caf50', color: '#2e7d32', icon: '✅' },
    error:   { bg: '#ffebee', border: '#f44336', color: '#c62828', icon: '❌' },
    warning: { bg: '#fff3e0', border: '#ff9800', color: '#e65100', icon: '⚠️' },
    info:    { bg: '#e3f2fd', border: '#1976d2', color: '#1565c0', icon: 'ℹ️' },
  };
  const c = colors[type] || colors.success;

  return (
    <div style={{
      position: 'fixed', top: 24, right: 24, zIndex: 9999,
      background: c.bg, border: `1.5px solid ${c.border}`, color: c.color,
      borderRadius: 10, padding: '14px 20px', minWidth: 280, maxWidth: 380,
      boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
      display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 500,
      animation: 'slideIn 0.3s ease'
    }}>
      <span style={{ fontSize: 18 }}>{c.icon}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <span onClick={onClose} style={{ cursor: 'pointer', fontSize: 16, opacity: 0.6 }}>✕</span>
      <style>{`@keyframes slideIn { from { transform: translateX(120%); opacity:0 } to { transform: translateX(0); opacity:1 } }`}</style>
    </div>
  );
};

export default Popup;