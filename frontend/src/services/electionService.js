import api from './api';

export const electionService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/api/elections', { params });
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch elections';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/elections/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Election not found';
      throw new Error(msg);
    }
  },

  create: async (electionData) => {
    try {
      const response = await api.post('/api/elections', electionData);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create election';
      throw new Error(msg);
    }
  },

  update: async (id, electionData) => {
    try {
      const response = await api.put(`/api/elections/${id}`, electionData);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update election';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/elections/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete election';
      throw new Error(msg);
    }
  }
};

export default electionService;
