import axiosClient from './axiosClient';

export const getTasks = async () => {
  const response = await axiosClient.get('/tasks');
  return response.data;
};

export const createTask = async (task) => {
  const response = await axiosClient.post('/tasks', task);
  return response.data;
};

export const updateTask = async (taskId, task) => {
  const response = await axiosClient.put(`/tasks/${taskId}`, task);
  return response.data;
};

export const deleteTask = async (taskId) => {
  await axiosClient.delete(`/tasks/${taskId}`);
};
