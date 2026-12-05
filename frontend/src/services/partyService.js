import api from './api';

export const partyService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/parties');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch parties';
      throw new Error(msg);
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/api/parties/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Party not found';
      throw new Error(msg);
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/api/parties', data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to create party';
      throw new Error(msg);
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/parties/${id}`, data);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to update party';
      throw new Error(msg);
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/api/parties/${id}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to delete party';
      throw new Error(msg);
    }
  }
};

export default partyService;
