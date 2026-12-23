import { useCallback } from 'react';
import { bugsApi } from '../services/api';
import { useFetch } from './useFetch';

export function useBug(id) {
  const loader = useCallback((signal) => bugsApi.get(id, signal), [id]);
  return useFetch(loader);
}
