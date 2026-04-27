import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import Button from '../components/ui/Button';
import { logout } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const AppLayout = ({ children }) => {
  const navigate = useNavigate();
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  const handleLogout = () => {
    logout();
    setAuthenticated(false);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b bg-card"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
          >
            Taskmate
          </motion.h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </motion.header>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppLayout;

