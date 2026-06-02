import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/auth';

const AuthService = () => {

  const register = async (data) => {
    try {
      const res = await axios.post(`${BASE_URL}/register`, data);
      return res.data;
    } catch (e) {
      return { success: false, message: e.response?.data?.message || e.message };
    }
  };

  const verifyOtp = async (email, otp) => {
    try {
      const res = await axios.post(`${BASE_URL}/register/verify-otp`, { email, otp });
      return res.data;
    } catch (e) {
      return { success: false, message: e.response?.data?.message || e.message };
    }
  };

  const setPassword = async (email, password, confirmPassword) => {
    try {
      const res = await axios.post(`${BASE_URL}/register/set-password`, { email, password, confirmPassword });
      return res.data;
    } catch (e) {
      return { success: false, message: e.response?.data?.message || e.message };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${BASE_URL}/login`, { email, password });
      return res.data;
    } catch (e) {
      return { message: e.response?.data?.message || 'Login failed' };
    }
  };

  // No auth token needed for these — strip header
  const getSecurityQuestion = async (email) => {
    try {
      const res = await axios.get(`${BASE_URL}/security-question?email=${encodeURIComponent(email)}`);
      return res.data;
    } catch (e) {
      return { securityQuestion: null, message: e.response?.data?.message || 'User not found' };
    }
  };

  const resetPassword = async (data) => {
    try {
      const res = await axios.post(`${BASE_URL}/forgot-password`, data);
      return { success: true, message: res.data };
    } catch (e) {
      return { success: false, message: e.response?.data?.message || 'Reset failed' };
    }
  };

  return { register, verifyOtp, setPassword, login, getSecurityQuestion, resetPassword };
};

export default AuthService;