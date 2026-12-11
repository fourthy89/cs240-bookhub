import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import BookGrid from '../components/BookGrid'
import BookGridSkeleton from '../components/BookGridSkeleton'
import QueryError from '../components/QueryError'
import Pagination from '../components/Pagination'
import { useBooks, usePrefetchNextBooks } from '../hooks/useBooks'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { PAGE_SIZE } from '../lib/constants'

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1)
  const search = searchParams.get('search') ?? ''

  useDocumentTitle('หนังสือทั้งหมด')
  const params = { page, search, topic: '', languages: '' }
  const { data, isPending, isError, error, refetch, isFetching, isPlaceholderData } = useBooks(params)
  usePrefetchNextBooks(params, Boolean(data?.next) && !isPlaceholderData)

  const updateParams = (nextPage: number, nextSearch: string) => {
    const params = new URLSearchParams()
    if (nextPage > 1) params.set('page', String(nextPage))
    if (nextSearch) params.set('search', nextSearch)
    setSearchParams(params)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q')
    updateParams(1, typeof q === 'string' ? q.trim() : '')
  }

  const handlePageChange = (nextPage: number) => {
    updateParams(nextPage, search)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">หนังสือทั้งหมด</h1>
          <p className="text-base-content/70">
            {data
              ? `พบ ${data.count.toLocaleString()} เล่ม · หน้า ${page} จาก ${totalPages.toLocaleString()}`
              : 'ค้นหาและเลือกอ่านหนังสือจาก Project Gutenberg'}
            {isFetching && !isPending && ' · กำลังอัปเดต...'}
          </p>
        </div>
        <form key={search} onSubmit={handleSubmit} className="join w-full sm:w-96">
          <input
            type="search"
            name="q"
            aria-label="ค้นหาหนังสือ"
            defaultValue={search}
            placeholder="ค้นหาชื่อหนังสือหรือผู้แต่ง..."
            className="input join-item w-full"
          />
          <button type="submit" className="btn btn-primary join-item">
            ค้นหา
          </button>
        </form>
      </div>

      {isPending && <BookGridSkeleton count={8} />}

      {isError && (
        <QueryError
          error={error}
          onRetry={() => void refetch()}
          isRetrying={isFetching}
          onNotFound={() => updateParams(1, search)}
        />
      )}

      {data && data.results.length === 0 && (
        <p className="py-16 text-center text-base-content/70">
          ไม่พบหนังสือที่ตรงกับคำค้นหา
        </p>
      )}

      {data && data.results.length > 0 && (
        <>
          <div className={isPlaceholderData ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
            <BookGrid books={data.results} />
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
        </>
      )}
    </section>
  )
}
