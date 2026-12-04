import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = localStorage.getItem('voting_auth_token');
        const storedUser = localStorage.getItem('voting_user');
        
        if (storedToken && storedUser) {
          try {
            const verifiedUser = await authService.getCurrentUser();
            setUser(verifiedUser);
            localStorage.setItem('voting_user', JSON.stringify(verifiedUser));
          } catch {
            // Token expired or invalid
            localStorage.removeItem('voting_auth_token');
            localStorage.removeItem('voting_user');
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Auth init error:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await authService.login({ email, password });
      setUser(result.user);
      localStorage.setItem('voting_user', JSON.stringify(result.user));
      if (result.token) {
        localStorage.setItem('voting_auth_token', result.token);
      }
      return result;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const result = await authService.register(userData);
      setUser(result.user);
      localStorage.setItem('voting_user', JSON.stringify(result.user));
      if (result.token) {
        localStorage.setItem('voting_auth_token', result.token);
      }
      return result;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.logout();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data) => {
    if (!user?.id) return;
    const updated = await userService.update(user.id, data);
    setUser(updated);
    localStorage.setItem('voting_user', JSON.stringify(updated));
    return updated;
  };

  const value = {
    user,
    role: user?.role || null,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isVoter: user?.role === 'voter',
    isCandidate: user?.role === 'candidate',
    loading,
    login,
    register,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
