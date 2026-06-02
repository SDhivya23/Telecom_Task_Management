import axios from 'axios';
import { getAuthHeaders } from '../utils/auth';

const BASE_URL = 'http://localhost:8080/api/engineer';

const EngineerService = () => {

  const safeRequest = async (fn, fallback) => {
    try { const res = await fn(); return res.data; }
    catch (e) { console.error('Engineer API Error:', e.response?.status, e.response?.data); return fallback; }
  };

  const getTasks    = ()                           => safeRequest(() => axios.get(`${BASE_URL}/tasks`, { headers: getAuthHeaders() }), []);
  const updateStatus= (id, status)                 => safeRequest(() => axios.put(`${BASE_URL}/tasks/${id}/status?status=${status}`, {}, { headers: getAuthHeaders() }), null);
  const updateTask  = (id, status, remarks)        => safeRequest(() => axios.post(`${BASE_URL}/tasks/${id}/update?status=${status}&remarks=${encodeURIComponent(remarks)}`, {}, { headers: getAuthHeaders() }), null);

  return { getTasks, updateStatus, updateTask };
};

export default EngineerService;