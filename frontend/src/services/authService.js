import api from './api';

export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/api/auth/login', credentials);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Login failed';
      throw new Error(msg);
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Registration failed';
      throw new Error(msg);
    }
  },

  logout: async () => {
    try {
      await api.post('/api/auth/logout');
    } catch {
      // Ignore network failure on logout
    }
    localStorage.removeItem('voting_auth_token');
    localStorage.removeItem('voting_user');
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/api/auth/me');
      return response.data;
    } catch {
      const stored = localStorage.getItem('voting_user');
      if (stored) return JSON.parse(stored);
      throw new Error('Not authenticated');
    }
  }
};

export default authService;
