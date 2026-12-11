import { Link } from 'react-router'
import BookGrid from '../components/BookGrid'
import BookGridSkeleton from '../components/BookGridSkeleton'
import ErrorState from '../components/ErrorState'
import { useBooksByIds } from '../hooks/useBooks'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useBookStore } from '../stores/useBookStore'

export default function CollectionPage() {
  useDocumentTitle('คอลเลกชันของฉัน')
  const bookmarks = useBookStore((s) => s.bookmarks)
  const clearBookmarks = useBookStore((s) => s.clearBookmarks)
  const { books, isPending, pendingCount, error, refetch, isFetching } = useBooksByIds(bookmarks)

  const handleClear = () => {
    if (window.confirm('ต้องการล้างคอลเลกชันทั้งหมดหรือไม่?')) clearBookmarks()
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">คอลเลกชันของฉัน</h1>
          <p className="text-base-content/70">
            หนังสือที่บันทึกไว้ {bookmarks.length} เล่ม (เก็บในเบราว์เซอร์ของคุณ)
          </p>
        </div>
        {bookmarks.length > 0 && (
          <button type="button" className="btn btn-outline btn-error btn-sm" onClick={handleClear}>
            ล้างคอลเลกชันทั้งหมด
          </button>
        )}
      </div>

      {bookmarks.length === 0 && (
        <div className="rounded-box bg-base-100 py-16 text-center shadow-sm">
          <p className="mb-4 text-lg">ยังไม่มีหนังสือในคอลเลกชัน</p>
          <Link to="/" className="btn btn-primary">
            ไปเลือกหนังสือ
          </Link>
        </div>
      )}

      {bookmarks.length > 0 && isPending && <BookGridSkeleton count={Math.min(bookmarks.length, 8)} />}

      {error && (
        <ErrorState
          message={error.message}
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      )}

      {books.length > 0 && pendingCount > 0 && (
        <p role="status" className="mb-3 text-sm text-base-content/70">
          กำลังโหลดอีก {pendingCount} เล่ม...
        </p>
      )}

      {books.length > 0 && <BookGrid books={books} />}
    </section>
  )
}
