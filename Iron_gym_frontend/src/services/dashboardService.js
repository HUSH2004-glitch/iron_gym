import api from './api';

export const getDashboardSummary = async () => {
  const response = await api.get('/dashboard/summary');
  return response.data.data;
};

export const getChartData = async (range = '7m') => {
  const response = await api.get('/dashboard/chart-data', { params: { range } });
  return response.data.data;
};
