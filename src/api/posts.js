import api from './client';


export const getPosts = async (page = 0, size = 20) => {
  const response = await api.get('/api/posts', {
    params: { page, size },
  });
  return response.data;
};


export const getPost = async (postId) => {
  const response = await api.get(`/api/posts/${postId}`);
  return response.data;
};


export const createPost = async (content) => {
  const response = await api.post('/api/posts', { content });
  return response.data;
};


export const updatePost = async (postId, content) => {
  const response = await api.put(`/api/posts/${postId}`, { content });
  return response.data;
};


export const deletePost = async (postId) => {
  await api.delete(`/api/posts/${postId}`);
};


export const likePost = async (postId) => {
  const response = await api.post(`/api/posts/${postId}/like`);
  return response.data;
};


export const unlikePost = async (postId) => {
  await api.delete(`/api/posts/${postId}/like`);
};