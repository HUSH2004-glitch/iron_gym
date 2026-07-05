import api from './api';

export const getWorkoutPlans = async () => {
  const response = await api.get('/workout-plans');
  return response.data.data;
};

export const getWorkoutPlan = async (id) => {
  const response = await api.get(`/workout-plans/${id}`);
  return response.data.data;
};

export const createWorkoutPlan = async (planData) => {
  const response = await api.post('/workout-plans', planData);
  return response.data.data;
};

export const updateWorkoutPlan = async (id, planData) => {
  const response = await api.put(`/workout-plans/${id}`, planData);
  return response.data.data;
};

export const deleteWorkoutPlan = async (id) => {
  const response = await api.delete(`/workout-plans/${id}`);
  return response.data.data;
};
