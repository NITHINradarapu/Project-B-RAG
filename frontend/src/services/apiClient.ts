import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { API_CONFIG, STORAGE_KEYS } from '@/constants'
import type { ApiError, AuthSession } from '@/types'

function readAccessToken(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION)
    if (!raw) return null
    const session = JSON.parse(raw) as Partial<AuthSession>
    return session.accessToken ?? null
  } catch {
    return null
  }
}

function attachInterceptors(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = readAccessToken()
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error: unknown) => Promise.reject(error),
  )

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string; code?: string }>) => {
      const normalizedError: ApiError = {
        status: error.response?.status ?? 500,
        message:
          error.response?.data?.message ||
          error.message ||
          'An unexpected service error occurred. Please try again.',
        code: error.response?.data?.code,
      }
      return Promise.reject(normalizedError)
    },
  )

  return instance
}

/**
 * Primary Java Spring Boot REST API client
 * Handles authentication, users, reports, nutrition, donation, and analytics endpoints.
 */
export const springApiClient = attachInterceptors(
  axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
  }),
)

/**
 * Python FastAPI AI & Document Processing client
 * Handles OCR extraction, RAG medical retrieval, and Gemini-powered explanations.
 */
export const aiApiClient = attachInterceptors(
  axios.create({
    baseURL: API_CONFIG.AI_BASE_URL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  }),
)
