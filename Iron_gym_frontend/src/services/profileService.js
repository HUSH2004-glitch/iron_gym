import api from './api';

export const getProfile = async () => {
  const response = await api.get('/profile');
  return response.data.data;
};

export const updateProfile = async (profileData) => {
  const response = await api.put('/profile', profileData);
  return response.data.data;
};

export const updatePassword = async (passwordData) => {
  const response = await api.put('/profile/password', passwordData);
  return response.data.data;
};
