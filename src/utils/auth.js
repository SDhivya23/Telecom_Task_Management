export const saveUser = (data) => {
  localStorage.setItem('token', data.token);
  localStorage.setItem('userId', data.userId);
  localStorage.setItem('name', data.name);
  localStorage.setItem('email', data.email);
  localStorage.setItem('role', data.role);
};
export const getToken    = () => localStorage.getItem('token');
export const getUserId   = () => localStorage.getItem('userId');
export const getUserName = () => localStorage.getItem('name');
export const getUserEmail= () => localStorage.getItem('email');
export const getUserRole = () => localStorage.getItem('role');

export const getAuthHeaders = () => {
  const token = getToken();
  return token
    ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
    : {};
};

export const isLoggedIn = () => !!getToken();

export const logout = () => {
  ['token','userId','name','email','role'].forEach(k => localStorage.removeItem(k));
};

export const getRedirectPath = (role) => {
  if (role === 'USER')     return '/user/menu';
  if (role === 'ENGINEER') return '/engineer/menu';
  if (role === 'ADMIN')    return '/admin/menu';
  return '/';
};