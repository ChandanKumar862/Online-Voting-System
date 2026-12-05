import api from './api';

export const userService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/users');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch users';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/users/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'User not found';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/users/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update user';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/users/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete user';
      throw new Error(msg);
    }
  }
};

export default userService;
