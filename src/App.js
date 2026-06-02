import './App.css';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';

import Home           from './components/home/Home';
import Login          from './components/auth/Login';
import Register       from './components/auth/Register';
import VerifyOtp      from './components/auth/VerifyOtp';
import SetPassword    from './components/auth/SetPassword';
import ForgotPassword from './components/auth/ForgotPassword';

import UserMenuNav  from './components/menu/UserMenu';
import UserProfile  from './components/user/UserProfile';
import UserTickets  from './components/user/UserTickets';
import RaiseTicket  from './components/user/RaiseTicket';

import EngineerMenuNav  from './components/menu/EngineerMenu';
import EngineerTasks    from './components/engineer/EngineerTasks';
import EngineerProfile  from './components/engineer/EngineerProfile';
import HazardView       from './components/engineer/HazardView';
import EngineerHolidays from './components/engineer/EngineerHolidays';

import AdminHome       from './components/admin/AdminHome';
import AdminDashboard  from './components/admin/AdminDashboard';
import AdminEngineers  from './components/admin/AdminEngineers';
import AdminAssign     from './components/admin/AdminAssign';
import AdminHazards    from './components/admin/AdminHazards';
import AdminHolidays   from './components/admin/AdminHolidays';
import AdminCreateUser from './components/admin/Admincreateuser.js';

import PrivateRoute from './components/shared/PrivateRoute';
import { getUserName } from './utils/auth';

const UserHome = () => (
  <div>
    <UserMenuNav />
    <div className="page"><div className="card">
      <h2>Welcome, {getUserName()} 👋</h2>
      <p style={{ color:'#555', marginTop:8 }}>You are logged in as User.</p>
      <div style={{ display:'flex', gap:12, marginTop:16, flexWrap:'wrap' }}>
        <a href="/user/tickets"><button>View My Tickets</button></a>
        <a href="/user/raise-ticket"><button style={{ background:'#388e3c' }}>Raise a Ticket</button></a>
        <a href="/user/profile"><button style={{ background:'#6a1b9a' }}>My Profile</button></a>
      </div>
    </div></div>
  </div>
);

const EngineerHome = () => (
  <div>
    <EngineerMenuNav />
    <div className="page"><div className="card">
      <h2>Welcome, {getUserName()} 👋</h2>
      <p style={{ color:'#555', marginTop:8 }}>You are logged in as Engineer.</p>
      <div style={{ display:'flex', gap:12, marginTop:16, flexWrap:'wrap' }}>
        <a href="/engineer/tasks"><button>My Tasks</button></a>
        <a href="/engineer/hazards"><button className="warning">⚠️ View Hazards</button></a>
        <a href="/engineer/holidays"><button style={{ background:'#388e3c' }}>📅 My Leaves</button></a>
        <a href="/engineer/profile"><button style={{ background:'#6a1b9a' }}>My Profile</button></a>
      </div>
    </div></div>
  </div>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/"               element={<Home />} />
          <Route path="/login"          element={<Login />} />
          <Route path="/register"       element={<Register />} />
          <Route path="/verify-otp"     element={<VerifyOtp />} />
          <Route path="/set-password"   element={<SetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* User */}
          <Route path="/user/menu"         element={<PrivateRoute role="USER"><UserHome /></PrivateRoute>} />
          <Route path="/user/profile"      element={<PrivateRoute role="USER"><UserProfile /></PrivateRoute>} />
          <Route path="/user/tickets"      element={<PrivateRoute role="USER"><UserTickets /></PrivateRoute>} />
          <Route path="/user/raise-ticket" element={<PrivateRoute role="USER"><RaiseTicket /></PrivateRoute>} />

          {/* Engineer */}
          <Route path="/engineer/menu"     element={<PrivateRoute role="ENGINEER"><EngineerHome /></PrivateRoute>} />
          <Route path="/engineer/tasks"    element={<PrivateRoute role="ENGINEER"><EngineerTasks /></PrivateRoute>} />
          <Route path="/engineer/profile"  element={<PrivateRoute role="ENGINEER"><EngineerProfile /></PrivateRoute>} />
          <Route path="/engineer/hazards"  element={<PrivateRoute role="ENGINEER"><HazardView /></PrivateRoute>} />
          <Route path="/engineer/holidays" element={<PrivateRoute role="ENGINEER"><EngineerHolidays /></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin/menu"        element={<PrivateRoute role="ADMIN"><AdminHome /></PrivateRoute>} />
          <Route path="/admin/dashboard"   element={<PrivateRoute role="ADMIN"><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/engineers"   element={<PrivateRoute role="ADMIN"><AdminEngineers /></PrivateRoute>} />
          <Route path="/admin/assign"      element={<PrivateRoute role="ADMIN"><AdminAssign /></PrivateRoute>} />
          <Route path="/admin/hazards"     element={<PrivateRoute role="ADMIN"><AdminHazards /></PrivateRoute>} />
          <Route path="/admin/holidays"    element={<PrivateRoute role="ADMIN"><AdminHolidays /></PrivateRoute>} />
          <Route path="/admin/create-user" element={<PrivateRoute role="ADMIN"><AdminCreateUser /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;