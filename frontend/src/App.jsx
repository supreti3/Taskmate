import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import { useRequireAuth } from './hooks/useAuth';
import useAuthStore from './store/authStore';
import { isAuthenticated } from './api/auth';

const PrivateRoute = ({ children }) => {
  const auth = useRequireAuth();
  return auth ? children : null;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated: authState } = useAuthStore();
  return !authState ? children : <Navigate to="/dashboard" />;
};

function App() {
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  useEffect(() => {
    setAuthenticated(isAuthenticated());
  }, [setAuthenticated]);

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
