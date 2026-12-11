import { QueryClient } from '@tanstack/react-query'
import { shouldRetry } from './api'

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 60,
        retry: shouldRetry,
        refetchOnWindowFocus: false,
      },
    },
  })
}
