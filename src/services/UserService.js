import axios from 'axios';
import { getAuthHeaders } from '../utils/auth';

const BASE_URL = 'http://localhost:8080/api';

const UserService = () => {

  const getProfile = async (userId) => {
    try {
      const res = await axios.get(`${BASE_URL}/profile/${userId}`, { headers: getAuthHeaders() });
      return res.data;
    } catch (e) { return null; }
  };

  const updateProfile = async (data) => {
    try {
      const res = await axios.put(`${BASE_URL}/profile`, data, { headers: getAuthHeaders() });
      return res.data;
    } catch (e) { return null; }
  };

  // adminId is passed so backend can link ticket to that admin
  const createTicket = async (userId, adminId, ticket) => {
    try {
      const url = adminId
        ? `${BASE_URL}/user/tickets/${userId}?adminId=${adminId}`
        : `${BASE_URL}/user/tickets/${userId}`;
      const res = await axios.post(url, ticket, { headers: getAuthHeaders() });
      return res.data;
    } catch (e) { return null; }
  };

  const getTickets = async (userId) => {
    try {
      const res = await axios.get(`${BASE_URL}/user/tickets/${userId}`, { headers: getAuthHeaders() });
      return res.data;
    } catch (e) { return []; }
  };

  return { getProfile, updateProfile, createTicket, getTickets };
};

export default UserService;