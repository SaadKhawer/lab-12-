import { useEffect, useState } from 'react';

/**
 * Custom hook to fetch JSON from a URL with AbortController cleanup,
 * response.ok verification, and manual refetch support.
 * Returns { data, loading, error, refetch }.
 */
export function useFetch(url) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const [reloadCount, setReloadCount] = useState(0);

  const requestKey = url ? `${url}#${reloadCount}` : null;

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setResult({ key: requestKey, data, error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ key: requestKey, data: null, error: error.message });
      });

    return () => {
      controller.abort();
    };
  }, [url, requestKey]);

  const loading = Boolean(requestKey) && result.key !== requestKey;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    refetch: () => setReloadCount((count) => count + 1),
  };
}
