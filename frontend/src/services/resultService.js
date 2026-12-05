import api from './api';

export const resultService = {
  getElectionResults: async (electionId) => {
    try {
      const response = await api.get(`/api/results/${electionId}`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch election results';
      throw new Error(msg);
    }
  },

  getWinner: async (electionId) => {
    try {
      const response = await api.get(`/api/results/${electionId}/winner`);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to fetch election winner';
      throw new Error(msg);
    }
  }
};

export default resultService;
