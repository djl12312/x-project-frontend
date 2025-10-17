import api from './client';


export const register = async (userData) => {
  const response = await api.post('/api/auth/register', userData);
  if (response.data.token) {
    localStorage.setItem('accessToken', response.data.token);
  }
  return response.data;
};


export const login = async (username, password) => {
  const response = await api.post('/api/auth/login', {
    username,
    password,
  });
  
  if (response.data.token) {
    localStorage.setItem('accessToken', response.data.token);
  }
  
  return response.data;
};


export const logout = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  window.location.href = '/login';
};


export const getCurrentUser = () => {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;
  

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    return null;
  }
};


export const isAuthenticated = () => {
  return !!localStorage.getItem('accessToken');
};