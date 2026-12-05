import api from './api';

export const stateService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/states');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch states';
      throw new Error(msg);
    }
  },

  getStateById: async (id) => {
    try {
      const response = await api.get(`/api/states/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'State not found';
      throw new Error(msg);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/api/states', data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create state';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/states/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update state';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/states/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete state';
      throw new Error(msg);
    }
  }
};

export default stateService;
