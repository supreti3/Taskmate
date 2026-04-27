import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { isAuthenticated } from '../api/auth';

export const useAuth = () => {
  const navigate = useNavigate();
  const { isAuthenticated: authState, setAuthenticated } = useAuthStore();

  useEffect(() => {
    const authenticated = isAuthenticated();
    setAuthenticated(authenticated);
  }, [setAuthenticated]);

  return {
    isAuthenticated: authState,
    setAuthenticated,
  };
};

export const useRequireAuth = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated;
};

