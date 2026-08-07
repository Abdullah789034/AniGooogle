import { useQuery } from '@tanstack/react-query';
import { getUnderratedAnime } from '../services/animeService';

export const useUnderratedAnime = () => {
  return useQuery({
    queryKey: ['underrated-anime'],
    queryFn: getUnderratedAnime,
    staleTime: 1000 * 60 * 10, 
  });
};