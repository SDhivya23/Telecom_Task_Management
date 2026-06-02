import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserName, logout } from '../../utils/auth';

const AdminMenu = () => {
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };
  return (
    <nav className="nav">
      <span className="brand">📡 Telecom Admin</span>
      <Link to="/admin/menu">Home</Link>
      <Link to="/admin/dashboard">Dashboard</Link>
      <Link to="/admin/engineers">Engineers</Link>
      <Link to="/admin/assign">Assign Tickets</Link>
      <Link to="/admin/hazards">Hazards</Link>
      <Link to="/admin/holidays">Leaves</Link>
      <Link to="/admin/create-user">➕ Create User</Link>
      <span style={{ marginLeft:'auto', color:'#c5cae9', fontSize:13 }}>🛡 {getUserName()}</span>
      <button className="logout" onClick={handleLogout} style={{ marginLeft:12 }}>Logout</button>
    </nav>
  );
};

export default AdminMenu;