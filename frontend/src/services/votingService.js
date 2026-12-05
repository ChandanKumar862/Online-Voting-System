import api from './api';

export const votingService = {
  submitVote: async (votePayload) => {
    try {
      const response = await api.post('/api/votes', votePayload);
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to submit vote';
      throw new Error(msg);
    }
  },

  getVoteStatus: async (electionId) => {
    try {
      const response = await api.get(`/api/votes/status/${electionId}`);
      return response.data;
    } catch (error) {
      // Default to not voted if 404 or unauthenticated
      if (error.response?.status === 404) {
        return { hasVoted: false, votedAt: null, receiptHash: null };
      }
      const msg = error.response?.data?.message || error.message;
      throw new Error(msg);
    }
  },

  getVoteHistory: async () => {
    try {
      const response = await api.get('/api/votes/history');
      return response.data;
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      throw new Error(msg);
    }
  }
};

export default votingService;
