import api from './client';


export const getUserProfile = async (username) => {
  const response = await api.get(`/api/users/${username}`);
  return response.data;
};


export const updateUserProfile = async (userData) => {
  const response = await api.put('/api/users/profile', userData);
  return response.data;
};


export const followUser = async (username) => {
  const response = await api.post(`/api/users/${username}/follow`);
  return response.data;
};


export const unfollowUser = async (username) => {
  await api.delete(`/api/users/${username}/follow`);
};


export const getFollowers = async (username) => {
  const response = await api.get(`/api/users/${username}/followers`);
  return response.data;
};


export const getFollowing = async (username) => {
  const response = await api.get(`/api/users/${username}/following`);
  return response.data;
};