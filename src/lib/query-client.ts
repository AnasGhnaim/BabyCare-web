import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './api-error'

const isClientError = (error: unknown) =>
  error instanceof ApiError && error.status !== undefined && error.status >= 400 && error.status < 500

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: (count, error) => !isClientError(error) && count < 2,
    },
  },
})
