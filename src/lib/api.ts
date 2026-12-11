import type { Book, BookListParams, GutendexResponse } from '../types/book'

export const API_BASE = 'https://gutendex.com/books'

const REQUEST_TIMEOUT_MS = 4000

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function shouldRetry(failureCount: number, error: Error): boolean {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false
  return failureCount < 1
}

async function getJson<T>(url: string, errorMessage: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, REQUEST_TIMEOUT_MS)
  const onAbort = () => controller.abort()
  if (signal?.aborted) controller.abort()
  signal?.addEventListener('abort', onAbort)

  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) {
      throw new ApiError(`${errorMessage} (HTTP ${res.status})`, res.status)
    }
    return (await res.json()) as T
  } catch (err) {
    if (timedOut) {
      throw new Error(`${errorMessage} (เซิร์ฟเวอร์ตอบช้าเกิน ${REQUEST_TIMEOUT_MS / 1000} วินาที)`)
    }
    if (err instanceof TypeError) {
      throw new Error(`${errorMessage} (เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต)`)
    }
    throw err
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}

export function fetchBooks(params: BookListParams, signal?: AbortSignal): Promise<GutendexResponse> {
  const query = new URLSearchParams()
  query.set('page', String(params.page))
  if (params.search) query.set('search', params.search)
  if (params.topic) query.set('topic', params.topic)
  if (params.languages) query.set('languages', params.languages)
  return getJson<GutendexResponse>(
    `${API_BASE}/?${query.toString()}`,
    'ไม่สามารถดึงรายการหนังสือได้',
    signal,
  )
}

export function fetchBook(id: string, signal?: AbortSignal): Promise<Book> {
  return getJson<Book>(`${API_BASE}/${id}/`, 'ไม่สามารถดึงข้อมูลหนังสือเล่มนี้ได้', signal)
}
