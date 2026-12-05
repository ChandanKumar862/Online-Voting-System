import api from './api';

export const positionService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/positions');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch positions';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/positions/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Position not found';
      throw new Error(msg);
    }
  },

  getByElection: async (electionId) => {
    try {
      const response = await api.get(`/api/elections/${electionId}/positions`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch positions for election';
      throw new Error(msg);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/api/positions', data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create position';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/positions/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update position';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/positions/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete position';
      throw new Error(msg);
    }
  }
};

export default positionService;
