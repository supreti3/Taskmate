import { create } from 'zustand';
import * as taskAPI from '../api/tasks';

const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  searchQuery: '',
  filter: 'all', // 'all', 'active', 'completed'

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilter: (filter) => set({ filter }),

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const tasks = await taskAPI.getTasks();
      set({ tasks, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  addTask: async (task) => {
    try {
      const newTask = await taskAPI.createTask(task);
      set((state) => ({ tasks: [...state.tasks, newTask] }));
      return newTask;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateTask: async (taskId, updates) => {
    try {
      const updatedTask = await taskAPI.updateTask(taskId, updates);
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === taskId ? updatedTask : t)),
      }));
      return updatedTask;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteTask: async (taskId) => {
    try {
      await taskAPI.deleteTask(taskId);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== taskId),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  toggleTask: async (task) => {
    await get().updateTask(task.id, { ...task, completed: !task.completed });
  },

  getFilteredTasks: () => {
    const { tasks, searchQuery, filter } = get();
    let filtered = tasks;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (task.description &&
            task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply status filter
    if (filter === 'active') {
      filtered = filtered.filter((task) => !task.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter((task) => task.completed);
    }

    return filtered;
  },
}));

export default useTaskStore;

