import { useEffect } from 'react'
import {
  keepPreviousData,
  queryOptions,
  useQueries,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseQueryResult,
} from '@tanstack/react-query'
import { ApiError, fetchBook, fetchBooks } from '../lib/api'
import type { Book, BookListParams, GutendexResponse } from '../types/book'

const STALE_TIME = 1000 * 60 * 30

function findBookInCache(queryClient: QueryClient, id: string | undefined): Book | undefined {
  for (const [, data] of queryClient.getQueriesData<GutendexResponse>({ queryKey: ['books'] })) {
    const found = data?.results.find((b) => String(b.id) === id)
    if (found) return found
  }
  return undefined
}

const booksQueryOptions = (params: BookListParams) =>
  queryOptions({
    queryKey: ['books', params],
    queryFn: ({ signal }) => fetchBooks(params, signal),
    staleTime: STALE_TIME,
  })

export const useBooks = (params: BookListParams) => {
  return useQuery({
    ...booksQueryOptions(params),
    placeholderData: keepPreviousData,
  })
}

export const usePrefetchNextBooks = (
  { page, search, topic, languages }: BookListParams,
  enabled: boolean,
) => {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!enabled) return
    void queryClient.prefetchQuery(booksQueryOptions({ page: page + 1, search, topic, languages }))
  }, [queryClient, enabled, page, search, topic, languages])
}

export const useBookDetail = (id: string | undefined) => {
  const queryClient = useQueryClient()

  return useQuery<Book>({
    queryKey: ['book', id],
    queryFn: ({ signal }) => fetchBook(id as string, signal),
    enabled: !!id,
    staleTime: STALE_TIME,
    initialData: () => findBookInCache(queryClient, id),
  })
}

const bookQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ['book', id],
    queryFn: ({ signal }) => fetchBook(id, signal),
    staleTime: STALE_TIME,
  })

const combineBooks = (results: UseQueryResult<Book, Error>[]) => {
  const failed = results.filter(
    (r) => r.isError && !(r.error instanceof ApiError && r.error.status === 404),
  )
  const books = results.flatMap((r) => (r.data ? [r.data] : []))
  return {
    books,
    isPending: books.length === 0 && results.some((r) => r.isPending),
    pendingCount: results.filter((r) => r.isPending).length,
    isFetching: results.some((r) => r.isFetching),
    error: failed[0]?.error ?? null,
  }
}

export const useBooksByIds = (ids: number[]) => {
  const queryClient = useQueryClient()

  const state = useQueries({
    queries: ids.map((id) => ({
      ...bookQueryOptions(String(id)),
      initialData: () => findBookInCache(queryClient, String(id)),
    })),
    combine: combineBooks,
  })

  const refetch = () =>
    queryClient.refetchQueries({
      queryKey: ['book'],
      type: 'active',
      predicate: (query) => query.state.status === 'error',
    })

  return { ...state, refetch }
}
