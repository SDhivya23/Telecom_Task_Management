import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserName, logout } from '../../utils/auth';

const EngineerMenu = () => {
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };
  return (
    <nav className="nav">
      <span className="brand">📡 Telecom - Engineer</span>
      <Link to="/engineer/menu">Home</Link>
      <Link to="/engineer/tasks">My Tasks</Link>
      <Link to="/engineer/profile">My Profile</Link>
      <Link to="/engineer/hazards">⚠️ Hazards</Link>
      <Link to="/engineer/holidays">📅 My Leaves</Link>
      <span style={{ marginLeft: 'auto', color: '#c5cae9', fontSize: 13 }}>🔧 {getUserName()}</span>
      <button className="logout" onClick={handleLogout} style={{ marginLeft: 12 }}>Logout</button>
    </nav>
  );
};

export default EngineerMenu;