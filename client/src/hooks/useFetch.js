import { useCallback, useEffect, useState } from 'react';

/**
 * Runs loader(signal) and tracks the result. The loader must be stable
 * (wrap it in useCallback). Outdated requests are aborted.
 */
export function useFetch(loader) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({ loader: null, version: 0, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    loader(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ loader, version, data, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ loader, version, data: null, error });
      });

    return () => controller.abort();
  }, [loader, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  // A result only counts if it belongs to the current request
  const sameQuery = result.loader === loader;
  const loading = !sameQuery || result.version !== version;

  return {
    data: sameQuery ? result.data : null,
    error: loading ? null : result.error,
    loading,
    reload,
  };
}
