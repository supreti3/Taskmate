import { create } from 'zustand';
import { isAuthenticated } from '../api/auth';

const useAuthStore = create((set) => ({
  isAuthenticated: isAuthenticated(),
  setAuthenticated: (value) => set({ isAuthenticated: value }),
}));

export default useAuthStore;

