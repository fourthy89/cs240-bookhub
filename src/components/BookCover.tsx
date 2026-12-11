import { useState } from 'react'
import { getCoverUrl } from '../lib/book'
import { BookIcon } from './Icons'
import type { Book } from '../types/book'

interface BookCoverProps {
  book: Book
  imgClassName: string
  placeholderClassName: string
}

export default function BookCover({ book, imgClassName, placeholderClassName }: BookCoverProps) {
  const [failed, setFailed] = useState<boolean>(false)
  const cover = getCoverUrl(book)

  if (!cover || failed) {
    return (
      <div className={placeholderClassName} role="img" aria-label={`ไม่มีปกหนังสือ ${book.title}`}>
        <BookIcon className="h-12 w-12 opacity-40" />
      </div>
    )
  }

  return (
    <img
      src={cover}
      alt={`ปกหนังสือ ${book.title}`}
      loading="lazy"
      className={imgClassName}
      onError={() => setFailed(true)}
    />
  )
}
