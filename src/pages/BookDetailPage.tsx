import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import BookCover from '../components/BookCover'
import ErrorState from '../components/ErrorState'
import SlowNotice from '../components/SlowNotice'
import { ArrowLeftIcon, BookIcon, HeartIcon } from '../components/Icons'
import { ApiError } from '../lib/api'
import { useBookDetail } from '../hooks/useBooks'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatAuthors, formatLifespan, getReadUrl } from '../lib/book'
import { useBookStore } from '../stores/useBookStore'
import { useHistoryStore } from '../stores/useHistoryStore'

function DetailSkeleton() {
  return (
    <>
      <SlowNotice />
      <div className="grid gap-6 md:grid-cols-[16rem_1fr]" aria-busy="true">
        <div className="skeleton h-80 w-full md:w-64" />
        <div className="flex flex-col gap-4">
          <div className="skeleton h-8 w-3/4" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-24 w-full" />
        </div>
      </div>
    </>
  )
}

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: book, isPending, isError, error, refetch, isFetching } = useBookDetail(id)

  useDocumentTitle(book ? book.title : 'รายละเอียดหนังสือ')

  const isBookmarked = useBookStore((s) => (id ? s.bookmarks.includes(Number(id)) : false))
  const toggleBookmark = useBookStore((s) => s.toggleBookmark)
  const addRecent = useHistoryStore((s) => s.addRecent)

  const bookId = book?.id
  useEffect(() => {
    if (bookId !== undefined) addRecent(bookId)
  }, [bookId, addRecent])

  return (
    <section>
      <Link to="/" className="btn btn-ghost btn-sm mb-4">
        <ArrowLeftIcon className="h-4 w-4" />
        กลับไปหน้ารายการ
      </Link>

      {isPending && <DetailSkeleton />}

      {isError &&
        (error instanceof ApiError && error.status === 404 ? (
          <div role="alert" className="rounded-box bg-base-100 py-16 text-center shadow-sm">
            <p className="mb-4 text-lg">ไม่พบหนังสือรหัส #{id}</p>
            <Link to="/" className="btn btn-primary">
              กลับไปหน้ารายการ
            </Link>
          </div>
        ) : (
          <ErrorState
            message={error.message}
            onRetry={() => void refetch()}
            isRetrying={isFetching}
          />
        ))}

      {book && (
        <article className="grid gap-6 md:grid-cols-[16rem_1fr]">
          <div>
            <BookCover
              key={book.id}
              book={book}
              imgClassName="w-full max-w-64 rounded-box shadow-md"
              placeholderClassName="flex h-80 w-full max-w-64 items-center justify-center rounded-box bg-base-300 text-6xl"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-3xl font-bold">{book.title}</h1>
              <p className="mt-1 text-base-content/70">รหัสหนังสือ #{book.id}</p>
            </div>

            <div>
              <h2 className="font-semibold">ผู้แต่ง</h2>
              {book.authors.length === 0 && <p>{formatAuthors(book.authors)}</p>}
              <ul>
                {book.authors.map((a) => (
                  <li key={a.name}>
                    {a.name}{' '}
                    <span className="text-sm text-base-content/60">
                      {formatLifespan(a)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stats stats-vertical bg-base-100 shadow sm:stats-horizontal">
              <div className="stat">
                <div className="stat-title">ดาวน์โหลด</div>
                <div className="stat-value text-2xl">
                  {book.download_count.toLocaleString()}
                </div>
              </div>
              <div className="stat">
                <div className="stat-title">ภาษา</div>
                <div className="stat-value text-2xl">
                  {book.languages.join(', ').toUpperCase()}
                </div>
              </div>
            </div>

            {book.subjects.length > 0 && (
              <div>
                <h2 className="mb-2 font-semibold">หัวข้อ (Subjects)</h2>
                <div className="flex flex-wrap gap-2">
                  {book.subjects.map((s) => (
                    <span key={s} className="badge badge-outline">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {book.bookshelves.length > 0 && (
              <div>
                <h2 className="mb-2 font-semibold">ชั้นหนังสือ (Bookshelves)</h2>
                <div className="flex flex-wrap gap-2">
                  {book.bookshelves.map((s) => (
                    <span key={s} className="badge badge-secondary badge-outline">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={`btn ${isBookmarked ? 'btn-error' : 'btn-outline'}`}
                onClick={() => toggleBookmark(book.id)}
                aria-pressed={isBookmarked}
              >
                <HeartIcon filled={isBookmarked} className="h-4 w-4" />
                {isBookmarked ? 'อยู่ในคอลเลกชันแล้ว' : 'เพิ่มในคอลเลกชัน'}
              </button>
              {getReadUrl(book) && (
                <a
                  href={getReadUrl(book)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <BookIcon className="h-4 w-4" />
                  อ่าน / ดาวน์โหลด
                </a>
              )}
            </div>
          </div>
        </article>
      )}
    </section>
  )
}
