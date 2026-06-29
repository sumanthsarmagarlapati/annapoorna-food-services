export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ApiError {
  status: number
  code: string
  message: string
  detail?: unknown
}
