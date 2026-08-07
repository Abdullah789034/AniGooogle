import { useMutation } from '@tanstack/react-query';
import { searchAnime } from '../services/searchService';

export const useSearch = () => {
  const mutation = useMutation({
    mutationFn: (query) => searchAnime(query),
  });

  return {
    search: mutation.mutate,
    results: mutation.data,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  };
};

export default useSearch;