import { Link } from 'react-router'
import { formatAuthors } from '../lib/book'
import { useBookStore } from '../stores/useBookStore'
import type { Book } from '../types/book'
import BookCover from './BookCover'
import { DownloadIcon, HeartIcon } from './Icons'

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  const isBookmarked = useBookStore((s) => s.bookmarks.includes(book.id))
  const toggleBookmark = useBookStore((s) => s.toggleBookmark)

  return (
    <article className="card bg-base-100 shadow-sm transition hover:shadow-lg">
      <figure className="h-56 bg-base-300">
        <BookCover
          book={book}
          imgClassName="h-full w-full object-cover"
          placeholderClassName="flex h-full w-full items-center justify-center text-5xl"
        />
      </figure>
      <div className="card-body gap-2 p-4">
        <h2 className="card-title line-clamp-2 text-base" title={book.title}>
          {book.title}
        </h2>
        <p className="line-clamp-1 text-sm text-base-content/70">
          {formatAuthors(book.authors)}
        </p>
        <p className="flex items-center gap-1 text-xs text-base-content/60">
          <DownloadIcon className="h-3.5 w-3.5" />
          {book.download_count.toLocaleString()} ครั้ง · {book.languages.join(', ').toUpperCase()}
        </p>
        <div className="card-actions mt-2 justify-between">
          <Link to={`/book/${book.id}`} className="btn btn-primary btn-sm">
            ดูรายละเอียด
          </Link>
          <button
            type="button"
            className={`btn btn-sm ${isBookmarked ? 'btn-error' : 'btn-outline'}`}
            onClick={() => toggleBookmark(book.id)}
            aria-pressed={isBookmarked}
          >
            <HeartIcon filled={isBookmarked} className="h-4 w-4" />
            {isBookmarked ? 'บันทึกแล้ว' : 'บันทึก'}
          </button>
        </div>
      </div>
    </article>
  )
}
