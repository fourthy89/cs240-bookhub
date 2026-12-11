import { useBooksByIds } from '../hooks/useBooks'
import { useHistoryStore } from '../stores/useHistoryStore'
import BookGrid from './BookGrid'
import BookGridSkeleton from './BookGridSkeleton'
import ErrorState from './ErrorState'

export default function RecentlyViewed() {
  const recentIds = useHistoryStore((s) => s.recentIds)
  const clearRecent = useHistoryStore((s) => s.clearRecent)
  const { books, isPending, error, refetch, isFetching } = useBooksByIds(recentIds)

  return (
    <section className="mb-10" aria-labelledby="recent-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="recent-heading" className="text-xl font-bold">
            ดูล่าสุด
          </h2>
          <p className="text-sm text-base-content/70">
            หนังสือที่คุณเปิดดูรายละเอียดล่าสุด (เก็บเฉพาะ ID ในเบราว์เซอร์)
          </p>
        </div>
        {recentIds.length > 0 && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearRecent}>
            ล้างประวัติ
          </button>
        )}
      </div>

      {recentIds.length === 0 && (
        <p className="rounded-box bg-base-100 py-8 text-center text-base-content/70 shadow-sm">
          ยังไม่มีประวัติการเปิดดู ลองเข้าไปดูรายละเอียดหนังสือสักเล่ม
        </p>
      )}

      {recentIds.length > 0 && isPending && <BookGridSkeleton count={Math.min(recentIds.length, 4)} />}

      {error && (
        <ErrorState message={error.message} onRetry={() => void refetch()} isRetrying={isFetching} />
      )}

      {books.length > 0 && <BookGrid books={books} />}
    </section>
  )
}
