import React from 'react';
import { Navigate } from 'react-router-dom';
import { isLoggedIn, getUserRole } from '../../utils/auth';

const PrivateRoute = ({ children, role }) => {
  if (!isLoggedIn()) return <Navigate to="/login" />;
  if (role && getUserRole() !== role) return <Navigate to="/" />;
  return children;
};

export default PrivateRoute;