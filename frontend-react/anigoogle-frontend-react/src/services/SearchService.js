import apiClient from '../api/client';

export const searchAnime = async (query) => {
  return apiClient.get('/search/gemini', {
    params: { query },
  });
};