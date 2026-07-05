import api from './api';

export const getMembershipPlans = async () => {
  const response = await api.get('/membership-plans');
  return response.data.data;
};

export const getMembershipPlan = async (id) => {
  const response = await api.get(`/membership-plans/${id}`);
  return response.data.data;
};

export const createMembershipPlan = async (planData) => {
  const response = await api.post('/membership-plans', planData);
  return response.data.data;
};

export const updateMembershipPlan = async (id, planData) => {
  const response = await api.put(`/membership-plans/${id}`, planData);
  return response.data.data;
};

export const deleteMembershipPlan = async (id) => {
  const response = await api.delete(`/membership-plans/${id}`);
  return response.data.data;
};
