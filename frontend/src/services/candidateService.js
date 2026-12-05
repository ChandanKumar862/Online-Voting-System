import api from './api';

export const candidateService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/api/candidates', { params });
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch candidates';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/candidates/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Candidate not found';
      throw new Error(msg);
    }
  },

  getByElection: async (electionId) => {
    try {
      const response = await api.get(`/api/candidates/election/${electionId}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch candidates for election';
      throw new Error(msg);
    }
  },

  getByConstituency: async (constituencyId) => {
    try {
      const response = await api.get(`/api/candidates/constituency/${constituencyId}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch candidates for constituency';
      throw new Error(msg);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/api/candidates', data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create candidate';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/candidates/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update candidate';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/candidates/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete candidate';
      throw new Error(msg);
    }
  }
};

export default candidateService;
