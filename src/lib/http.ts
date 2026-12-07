import axios, { type AxiosError } from 'axios'
import { useSessionStore } from '@/features/auth/store'
import { ApiError, isApiErrorCode } from './api-error'

/** Used by features/<feature>/api.ts once babycare-api is available. */
export const http = axios.create({ baseURL: import.meta.env.VITE_API_URL })

http.interceptors.request.use((config) => {
  const token = useSessionStore.getState().session?.token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(undefined, (error: AxiosError<{ code?: string }>) => {
  if (!error.response) throw new ApiError('network')
  const { status, data } = error.response
  if (status === 401) useSessionStore.getState().clear()
  if (isApiErrorCode(data?.code)) throw new ApiError(data.code, status)
  if (status === 401) throw new ApiError('unauthorized', status)
  if (status === 404) throw new ApiError('notFound', status)
  throw new ApiError('unknown', status)
})
