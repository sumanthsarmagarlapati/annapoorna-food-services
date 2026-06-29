import axios from 'axios'
import type { AxiosError } from 'axios'
import { env } from '@/config/env'
import type { ApiError } from '@/types'

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    const apiError: ApiError = {
      status: err.response?.status ?? 0,
      code: String(err.code ?? 'UNKNOWN'),
      message: (err.response?.data as Record<string, unknown>)?.detail as string
        ?? err.message,
      detail: err.response?.data,
    }
    if (apiError.status === 401) {
      localStorage.removeItem('auth_token')
      window.dispatchEvent(new Event('auth:logout'))
    }
    return Promise.reject(apiError)
  },
)
