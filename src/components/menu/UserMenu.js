import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserName, logout } from '../../utils/auth';

const UserMenu = () => {
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };
  return (
    <nav className="nav">
      <span className="brand">📡 Telecom - User</span>
      <Link to="/user/menu">Home</Link>
      <Link to="/user/profile">My Profile</Link>
      <Link to="/user/tickets">My Tickets</Link>
      <Link to="/user/raise-ticket">Raise Ticket</Link>
      <span style={{ marginLeft: 'auto', color: '#c5cae9', fontSize: 13 }}>👤 {getUserName()}</span>
      <button className="logout" onClick={handleLogout} style={{ marginLeft: 12 }}>Logout</button>
    </nav>
  );
};

export default UserMenu;