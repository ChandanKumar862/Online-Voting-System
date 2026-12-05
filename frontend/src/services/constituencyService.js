import api from './api';

export const constituencyService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/constituencies');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch constituencies';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/constituencies/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Constituency not found';
      throw new Error(msg);
    }
  },

  getByState: async (stateId) => {
    try {
      const response = await api.get(`/api/states/${stateId}/constituencies`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch constituencies for state';
      throw new Error(msg);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/api/constituencies', data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create constituency';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/constituencies/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update constituency';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/constituencies/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete constituency';
      throw new Error(msg);
    }
  }
};

export default constituencyService;
