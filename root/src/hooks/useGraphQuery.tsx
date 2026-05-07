import { graphClient } from '../utils/graphClient'
import { useEffect, useState } from 'react'

export const useGraphQuery = <T = unknown>(request: string, variables?: Record<string, any>) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<unknown>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    const gqlFetch = async () => {
      try {
        const data = await graphClient.request<T>(request, variables);
        setData(data);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };
    gqlFetch();
  }, [request, JSON.stringify(variables)]);

  return { data, error, isLoading };
}