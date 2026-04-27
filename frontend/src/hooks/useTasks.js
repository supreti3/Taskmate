import { useEffect } from 'react';
import useTaskStore from '../store/taskStore';

export const useTasks = () => {
  const {
    tasks,
    loading,
    error,
    searchQuery,
    filter,
    setSearchQuery,
    setFilter,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    getFilteredTasks,
  } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    loading,
    error,
    searchQuery,
    filter,
    setSearchQuery,
    setFilter,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    filteredTasks: getFilteredTasks(),
  };
};

