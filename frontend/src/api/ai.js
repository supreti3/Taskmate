import axiosClient from './axiosClient';

export const improveTask = async (text) => {
  const response = await axiosClient.post('/tasks/improve', { text });
  return response.data;
};

