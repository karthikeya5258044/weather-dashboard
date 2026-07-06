import { useState, useCallback, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { weatherAPI } from '../services/api';

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const debounceTimer = useRef<NodeJS.Timeout>();

  const { data: searchResults = [], isLoading } = useQuery({
    queryKey: ['cities', searchQuery],
    queryFn: () => (searchQuery ? weatherAPI.searchCities(searchQuery) : Promise.resolve([])),
    enabled: searchQuery.length > 0,
    staleTime: 5 * 60 * 1000,
  });

  const handleSearch = useCallback((query: string) => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => setSearchQuery(query), 300);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
  }, []);

  return { searchQuery, searchResults, isLoading, handleSearch, clearSearch };
};
