import axios from 'axios';
import { getAuthHeaders } from '../utils/auth';

const BASE = 'http://localhost:8080/api/admin';

const AdminService = () => {

  const err = (e, fb) => { console.error('Admin API:', e.response?.status, e.response?.data); return fb; };

  const getDashboard         = async (adminId) => { try { return (await axios.get(`${BASE}/dashboard/${adminId}`, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,{}); }};
  const getAvailableEngineers= async ()        => { try { return (await axios.get(`${BASE}/available-engineers`,  { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const getEngineersOnLeave  = async ()        => { try { return (await axios.get(`${BASE}/engineers-on-leave`,   { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const getAdmins            = async ()        => { try { return (await axios.get(`${BASE}/admins`,               { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const getMyOpenTickets     = async (adminId) => { try { return (await axios.get(`${BASE}/open-tickets/${adminId}`, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const getAllAssignments     = async (adminId) => { try { return (await axios.get(`${BASE}/assignments/${adminId}`, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};

  const assign      = async (ticketId, engineerId) => { try { return (await axios.post(`${BASE}/assign?ticketId=${ticketId}&engineerId=${engineerId}`,   {}, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};
  const smartAssign = async (ticketId)             => { try { return (await axios.post(`${BASE}/smart-assign?ticketId=${ticketId}`,                       {}, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};
  const reassign    = async (ticketId, engineerId) => { try { return (await axios.put( `${BASE}/reassign?ticketId=${ticketId}&engineerId=${engineerId}`,  {}, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};

  const getHazards   = async ()       => { try { return (await axios.get(`${BASE}/hazards`,        { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const createHazard = async (data)   => { try { return (await axios.post(`${BASE}/hazards`, data,  { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};
  const updateHazard = async (id,data)=> { try { return (await axios.put(`${BASE}/hazards/${id}`, data, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};
  const deleteHazard = async (id)     => { try { return (await axios.delete(`${BASE}/hazards/${id}`,    { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};

  const getAllHolidays= async ()      => { try { return (await axios.get(`http://localhost:8080/api/holidays/all`, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,[]); }};
  const deleteHoliday= async (id)    => { try { return (await axios.delete(`http://localhost:8080/api/holidays/${id}`, { headers: getAuthHeaders() })).data; } catch(e){ return err(e,null); }};

  const getNotifications = async () => {
    try {
      const userId = localStorage.getItem('userId');
      return (await axios.get(`http://localhost:8080/api/notifications/${userId}`, { headers: getAuthHeaders() })).data;
    } catch(e){ return err(e,[]); }
  };

  // Admin creates user (engineer/admin) — POST /api/admin/create-user
  const createUser = async (data) => {
    try { return (await axios.post(`${BASE}/create-user`, data, { headers: getAuthHeaders() })).data; }
    catch(e){ return err(e,null); }
  };

  return {
    getDashboard, getAvailableEngineers, getEngineersOnLeave, getAdmins,
    getMyOpenTickets, getAllAssignments,
    assign, smartAssign, reassign,
    getHazards, createHazard, updateHazard, deleteHazard,
    getAllHolidays, deleteHoliday,
    getNotifications, createUser
  };
};

export default AdminService;